class Types::BaseField < GraphQL::Schema::Field
  def initialize(*args, **kwargs, &block)
    super
    # Add caching to all fields by default
    extension(Extensions::CacheExtension, cache: true)
  end
end
