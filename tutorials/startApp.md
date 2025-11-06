# Про запуск приложения

### Про Docker
- Если нужно проверить приложение на целостность и работоспособность в общем, используйте:
```sh
# Учитывая, что находитесь в корне проекта
docker compose up --build --watch
```
- Это запустит: `frontend`, `backend`, `ai`, `nginx`, `db`, `db_admin`.
- Подробнее в `docker-compose.yaml` и соответствующих `Dockerfile`.
### По отдельности
- Однако если проверяете лишь свою часть, то достаточно запуска по отдельности. Так, для `backend`:
```sh
# Корень проекта...
cd backend
go mod tidy    # для установки зависимостей из go.mod
go run main.go # или go run .
```
- А для `frontend`:
```sh
cd frontend
npm install # если нет зависимостей
npm run dev # пока для разработки
```
- Для `ai`:
```sh
cd ai
# На согласовании.
```

## Некоторые моменты по ИИ

- При запуске ИИ, как отдельной части, необходимо:
- Если Windows (`Powershell`)
```pwsh
cd ai
py -m venv venv # создание виртуального окружения.
# при работе с контейнером, оно не требуется.
./venv/Scripts/Activate.ps1 # Активация окружения
pip install -r requirements.txt
# дальше продолжение работы с кодом
# строки 2 и 5 можно пропустить, если уже имеется виртуальное окружение
```
- Если Linux/BSD (`bash/zsh/fish`)
```sh
cd ai
python3 -m venv venv
source venv/bin/activate 
# если zsh - activate.zsh
# если fish - activate.fish
pip install -r requirements.txt
```