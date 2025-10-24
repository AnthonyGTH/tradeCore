class TradecoreSchema < GraphQL::Schema
  mutation(Types::MutationType)
  query(Types::QueryType)

  # Enable batch loading
  use GraphQL::Batch

  # Enable introspection in development
  introspection(true) if Rails.env.development?

  # Error handling
  rescue_from(ActiveRecord::RecordNotFound) do |err, obj, args, ctx, field|
    GraphQL::ExecutionError.new("Record not found: #{err.message}")
  end

  rescue_from(ActiveRecord::RecordInvalid) do |err, obj, args, ctx, field|
    GraphQL::ExecutionError.new("Validation failed: #{err.record.errors.full_messages.join(', ')}")
  end

  rescue_from(StandardError) do |err, obj, args, ctx, field|
    Rails.logger.error "GraphQL Error: #{err.message}"
    Rails.logger.error err.backtrace.join("\n")
    
    if Rails.env.development?
      GraphQL::ExecutionError.new("Internal error: #{err.message}")
    else
      GraphQL::ExecutionError.new("Something went wrong")
    end
  end
end
