from google.protobuf.internal import containers as _containers
from google.protobuf import descriptor as _descriptor
from google.protobuf import message as _message
from typing import ClassVar as _ClassVar, Iterable as _Iterable, Mapping as _Mapping, Optional as _Optional, Union as _Union

DESCRIPTOR: _descriptor.FileDescriptor

class ChatbotData(_message.Message):
    __slots__ = ["description", "firstMessage", "messageFormat", "name", "scenario"]
    DESCRIPTION_FIELD_NUMBER: _ClassVar[int]
    FIRSTMESSAGE_FIELD_NUMBER: _ClassVar[int]
    MESSAGEFORMAT_FIELD_NUMBER: _ClassVar[int]
    NAME_FIELD_NUMBER: _ClassVar[int]
    SCENARIO_FIELD_NUMBER: _ClassVar[int]
    description: str
    firstMessage: str
    messageFormat: str
    name: str
    scenario: str
    def __init__(self, name: _Optional[str] = ..., description: _Optional[str] = ..., firstMessage: _Optional[str] = ..., scenario: _Optional[str] = ..., messageFormat: _Optional[str] = ...) -> None: ...

class GenerateRequest(_message.Message):
    __slots__ = ["chatbotData", "context", "personaData", "settings"]
    class Message(_message.Message):
        __slots__ = ["content", "role"]
        CONTENT_FIELD_NUMBER: _ClassVar[int]
        ROLE_FIELD_NUMBER: _ClassVar[int]
        content: str
        role: str
        def __init__(self, content: _Optional[str] = ..., role: _Optional[str] = ...) -> None: ...
    CHATBOTDATA_FIELD_NUMBER: _ClassVar[int]
    CONTEXT_FIELD_NUMBER: _ClassVar[int]
    PERSONADATA_FIELD_NUMBER: _ClassVar[int]
    SETTINGS_FIELD_NUMBER: _ClassVar[int]
    chatbotData: ChatbotData
    context: _containers.RepeatedCompositeFieldContainer[GenerateRequest.Message]
    personaData: PersonaData
    settings: UserSettings
    def __init__(self, context: _Optional[_Iterable[_Union[GenerateRequest.Message, _Mapping]]] = ..., chatbotData: _Optional[_Union[ChatbotData, _Mapping]] = ..., personaData: _Optional[_Union[PersonaData, _Mapping]] = ..., settings: _Optional[_Union[UserSettings, _Mapping]] = ...) -> None: ...

class PersonaData(_message.Message):
    __slots__ = ["description", "name"]
    DESCRIPTION_FIELD_NUMBER: _ClassVar[int]
    NAME_FIELD_NUMBER: _ClassVar[int]
    description: str
    name: str
    def __init__(self, name: _Optional[str] = ..., description: _Optional[str] = ...) -> None: ...

class Provider(_message.Message):
    __slots__ = ["apiKey", "apiURL", "customPrompt", "modelName", "providerName", "reasoningEffort", "setThink"]
    APIKEY_FIELD_NUMBER: _ClassVar[int]
    APIURL_FIELD_NUMBER: _ClassVar[int]
    CUSTOMPROMPT_FIELD_NUMBER: _ClassVar[int]
    MODELNAME_FIELD_NUMBER: _ClassVar[int]
    PROVIDERNAME_FIELD_NUMBER: _ClassVar[int]
    REASONINGEFFORT_FIELD_NUMBER: _ClassVar[int]
    SETTHINK_FIELD_NUMBER: _ClassVar[int]
    apiKey: str
    apiURL: str
    customPrompt: str
    modelName: str
    providerName: str
    reasoningEffort: str
    setThink: bool
    def __init__(self, providerName: _Optional[str] = ..., apiKey: _Optional[str] = ..., modelName: _Optional[str] = ..., apiURL: _Optional[str] = ..., customPrompt: _Optional[str] = ..., setThink: bool = ..., reasoningEffort: _Optional[str] = ...) -> None: ...

class ReplyRequest(_message.Message):
    __slots__ = ["content", "outputTokens", "thinkContent"]
    CONTENT_FIELD_NUMBER: _ClassVar[int]
    OUTPUTTOKENS_FIELD_NUMBER: _ClassVar[int]
    THINKCONTENT_FIELD_NUMBER: _ClassVar[int]
    content: str
    outputTokens: int
    thinkContent: str
    def __init__(self, content: _Optional[str] = ..., thinkContent: _Optional[str] = ..., outputTokens: _Optional[int] = ...) -> None: ...

class UserSettings(_message.Message):
    __slots__ = ["provider", "temperature", "tokenMaximum"]
    PROVIDER_FIELD_NUMBER: _ClassVar[int]
    TEMPERATURE_FIELD_NUMBER: _ClassVar[int]
    TOKENMAXIMUM_FIELD_NUMBER: _ClassVar[int]
    provider: Provider
    temperature: float
    tokenMaximum: int
    def __init__(self, tokenMaximum: _Optional[int] = ..., temperature: _Optional[float] = ..., provider: _Optional[_Union[Provider, _Mapping]] = ...) -> None: ...
