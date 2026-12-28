# Текущее состояние

git status

# Список веток

git branch

# Создать рабочую ветку

git switch -c feat/business-categories

# Переключиться на main

git switch main

# Посмотреть изменения

git diff

# Посмотреть подготовленные изменения

git diff --staged

# Подготовить изменения

git add .

# Создать коммит

git commit -m "feat: add business categories"

# Отправить текущую ветку

git push -u origin HEAD

# История коммитов

git log --oneline -10

# Проверить подключённый репозиторий

git remote -v
