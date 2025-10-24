class InventoryExportMailer < ApplicationMailer
  def export_complete(user, format)
    @user = user
    @format = format
    
    mail(
      to: user.email,
      subject: "Inventory Export Complete - #{format.upcase}"
    )
  end
end
