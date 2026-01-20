### Обновление Protobuf-файлов
```sh
# for python
# parent dir: MP2
protoc --proto_path=protos --python_out=ai --pyi_out=ai protos/generate.proto
```