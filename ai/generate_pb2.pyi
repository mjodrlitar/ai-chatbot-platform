from google.protobuf import descriptor as _descriptor
from google.protobuf import message as _message
from collections.abc import Mapping as _Mapping
from typing import ClassVar as _ClassVar, Optional as _Optional, Union as _Union

DESCRIPTOR: _descriptor.FileDescriptor

class Provider(_message.Message):
    __slots__ = ("providerName", "apiKey", "model", "apiURL", "customPrompt", "setThink", "reasoningEffort")
    PROVIDERNAME_FIELD_NUMBER: _ClassVar[int]
    APIKEY_FIELD_NUMBER: _ClassVar[int]
    MODEL_FIELD_NUMBER: _ClassVar[int]
    APIURL_FIELD_NUMBER: _ClassVar[int]
    CUSTOMPROMPT_FIELD_NUMBER: _ClassVar[int]
    SETTHINK_FIELD_NUMBER: _ClassVar[int]
    REASONINGEFFORT_FIELD_NUMBER: _ClassVar[int]
    providerName: str
    apiKey: str
    model: str
    apiURL: str
    customPrompt: str
    setThink: bool
    reasoningEffort: str
    def __init__(self, providerName: _Optional[str] = ..., apiKey: _Optional[str] = ..., model: _Optional[str] = ..., apiURL: _Optional[str] = ..., customPrompt: _Optional[str] = ..., setThink: bool = ..., reasoningEffort: _Optional[str] = ...) -> None: ...

class UserSettings(_message.Message):
    __slots__ = ("tokenCount", "temperature", "contextSize", "provider")
    TOKENCOUNT_FIELD_NUMBER: _ClassVar[int]
    TEMPERATURE_FIELD_NUMBER: _ClassVar[int]
    CONTEXTSIZE_FIELD_NUMBER: _ClassVar[int]
    PROVIDER_FIELD_NUMBER: _ClassVar[int]
    tokenCount: int
    temperature: float
    contextSize: int
    provider: Provider
    def __init__(self, tokenCount: _Optional[int] = ..., temperature: _Optional[float] = ..., contextSize: _Optional[int] = ..., provider: _Optional[_Union[Provider, _Mapping]] = ...) -> None: ...

class GenerateRequest(_message.Message):
    __slots__ = ("content", "settings")
    CONTENT_FIELD_NUMBER: _ClassVar[int]
    SETTINGS_FIELD_NUMBER: _ClassVar[int]
    content: str
    settings: UserSettings
    def __init__(self, content: _Optional[str] = ..., settings: _Optional[_Union[UserSettings, _Mapping]] = ...) -> None: ...

class ReplyRequest(_message.Message):
    __slots__ = ("content", "thinkContent", "outputTokens")
    CONTENT_FIELD_NUMBER: _ClassVar[int]
    THINKCONTENT_FIELD_NUMBER: _ClassVar[int]
    OUTPUTTOKENS_FIELD_NUMBER: _ClassVar[int]
    content: str
    thinkContent: str
    outputTokens: int
    def __init__(self, content: _Optional[str] = ..., thinkContent: _Optional[str] = ..., outputTokens: _Optional[int] = ...) -> None: ...
