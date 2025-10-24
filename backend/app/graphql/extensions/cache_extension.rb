module Extensions
  class CacheExtension < GraphQL::Schema::FieldExtension
    def resolve(object:, arguments:, context:, **rest)
      # Only cache in production and if cache is enabled
      return yield(object, arguments, context, **rest) unless Rails.env.production?
      return yield(object, arguments, context, **rest) unless options[:cache]

      cache_key = "graphql:#{field.owner.name}:#{field.name}:#{object.id}:#{arguments.hash}"
      
      Rails.cache.fetch(cache_key, expires_in: 5.minutes) do
        yield(object, arguments, context, **rest)
      end
    end
  end
end
