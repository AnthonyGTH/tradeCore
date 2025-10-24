class ApplicationController < ActionController::API
  include ActionController::HttpAuthentication::Token::ControllerMethods

  before_action :authenticate_user!
  before_action :set_current_user

  private

  def authenticate_user!
    token = request.headers['Authorization']&.split(' ')&.last
    return render json: { error: 'Token missing' }, status: :unauthorized unless token

    begin
      decoded_token = JWT.decode(token, Rails.application.credentials.jwt_secret, true, algorithm: 'HS256')
      @current_user_id = decoded_token[0]['user_id']
    rescue JWT::DecodeError
      render json: { error: 'Invalid token' }, status: :unauthorized
    end
  end

  def set_current_user
    @current_user = User.find(@current_user_id) if @current_user_id
  end

  def current_user
    @current_user
  end
end
