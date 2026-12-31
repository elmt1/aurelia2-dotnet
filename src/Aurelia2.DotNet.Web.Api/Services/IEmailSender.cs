namespace Aurelia2.DotNet.Web.Api.Services;

public interface IEmailSender
{
    Task SendEmailAsync(string email, string subject, string htmlMessage);
}
