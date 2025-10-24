class UploadsController < ApplicationController
  def create
    # Simple file upload handling
    if params[:file].present?
      # In a real application, you'd want to use Active Storage
      # For now, we'll just return a success response
      render json: { 
        message: 'File uploaded successfully',
        filename: params[:file].original_filename
      }
    else
      render json: { error: 'No file provided' }, status: :bad_request
    end
  end
end
