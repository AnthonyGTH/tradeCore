require 'flipper/adapters/redis'

Flipper.configure do |config|
  config.default do
    Flipper.new(Flipper::Adapters::Redis.new(Redis.current))
  end
end
