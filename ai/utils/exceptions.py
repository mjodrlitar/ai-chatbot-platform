# utils/exceptions.py

class ProviderError(Exception):
    pass

class ProviderAuthError(ProviderError):
    pass

class ProviderNetworkError(ProviderError):
    pass