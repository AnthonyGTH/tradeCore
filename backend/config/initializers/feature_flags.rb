# Feature Flags Configuration
# This file sets up feature flags for A/B testing and gradual rollouts

# Enable feature flags for different user segments
Rails.application.config.after_initialize do
  # Example feature flags
  Flipper.configure do |config|
    config.default do
      Flipper.new(Flipper::Adapters::Redis.new(Redis.current))
    end
  end

  # Initialize default feature flags
  setup_default_flags
end

def setup_default_flags
  # New checkout UI - A/B test different layouts
  unless Flipper.exist?(:new_checkout_ui)
    Flipper[:new_checkout_ui].enable_percentage_of_time(10) # 10% of users
  end

  # Digital wallet payments - gradual rollout
  unless Flipper.exist?(:digital_wallet_payments)
    Flipper[:digital_wallet_payments].enable_percentage_of_time(25) # 25% of users
  end

  # Advanced reports - admin only initially
  unless Flipper.exist?(:advanced_reports)
    Flipper[:advanced_reports].enable_group(:admins)
  end

  # Real-time notifications - beta feature
  unless Flipper.exist?(:real_time_notifications)
    Flipper[:real_time_notifications].enable_percentage_of_time(5) # 5% of users
  end

  # Inventory alerts - manager and admin only
  unless Flipper.exist?(:inventory_alerts)
    Flipper[:inventory_alerts].enable_group(:managers)
  end

  # Bulk operations - power users
  unless Flipper.exist?(:bulk_operations)
    Flipper[:bulk_operations].enable_percentage_of_time(15) # 15% of users
  end
end

# Define user groups for feature flags
Flipper.register(:admins) do |actor|
  actor.respond_to?(:admin?) && actor.admin?
end

Flipper.register(:managers) do |actor|
  actor.respond_to?(:manager?) && (actor.manager? || actor.admin?)
end

Flipper.register(:power_users) do |actor|
  # Define power users based on activity or other criteria
  actor.respond_to?(:sales_count) && actor.sales_count > 100
end
