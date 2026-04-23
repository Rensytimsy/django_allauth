from allauth.account.adapter import DefaultAccountAdapter

class CustomAdapter(DefaultAccountAdapter):
    def get_email_confirmation_url(self, request, emailconfirmation):
        return f"http://localhost:3000/auth/emails/verify-email/{emailconfirmation.key}"