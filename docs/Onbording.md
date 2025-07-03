# Onboarding: IQManagerFront

Добро пожаловать в фронтенд проекта IQManager! Этот документ поможет быстро поднять проект и понять его структуру.

Адреса в продакшене:
- [Домен 1 - https://www.iqmanager.org/](https://www.iqmanager.org/)
- [Домен 2 - https://iqmanager.org/](https://iqmanager.org/)

---

## Установка

### 1. Клонируем репозиторий

```bash
git clone https://github.com/IqmanagerSite/IqmanagerFront.git
cd IQmanagerFront
```

### 2.  Создать .env файл по примеру .env.example 

### 3.  Запустить проект 

```bash
cd /path-to-project
npm install
npm run dev
```

### 4. В файле consts\url.ts для локальной разработки необходимо 

  4.1 Раскомментировать эту часть кода - локальные пути
  ```bash
    // export const CLIENT_SERVER_BASE = 'http://localhost:8081';
    // export const PERFORMER_SERVER_BASE = 'http://localhost:8082';
    // export const ADMIN_SERVER_BASE = 'http://localhost:8083';
  ```

  4.2 Закомментировать эту часть кода - пути для продакшена
  ```bash
    export const CLIENT_SERVER_BASE = 'https://iqmanager.org/client-api';
    export const PERFORMER_SERVER_BASE = 'https://iqmanager.org/performer-api';
    export const ADMIN_SERVER_BASE = 'https://iqmanager.org/admin-api';
   ```

TODO: На будущее нужно проблему с путями решить через переменные в .env

## Figma-дизайн: 
- [главная страница](https://www.figma.com/design/bSnS31VDL2wCAED981xwlU/IQ_prototype?node-id=0-1&p=f&t=kL1_)
- [каталог](https://www.figma.com/design/bSnS31VDL2wCAED981xwlU/IQ_prototype?node-id=3245-244&t=uG2Gbz0uwPhlMy5R-1)

## API Swagger - документация API бекенда, ссылки для локальной разработки: 
- [порт 8081 заказчик](http://localhost:8081/swagger-ui/#)
- [порт 8082 исполнитель](http://localhost:8082/swagger-ui/#)
- [порт 8083 админ](http://localhost:8083/swagger-ui/#)


## Алгоритм поднятия локально бекенд серверов
1. Запустить XAMPP
2. Нажать MY SQl - start и Apache - start
3. В IDE запускаем 3-4 терминала: 2-3 для бэка (смотря какие роли нужны в моменте) и 1 для фронта
4. для бэка запускаем команды 
    - java -jar ReactIqManagerC.jar --spring.profiles.active=[name]
    - java -jar ReactIqManagerP.jar --spring.profiles.active=[name]
    - java -jar ReactIqManagerA.jar --spring.profiles.active=[name]
5. запускаем фронт


## Для тестовых пользователей используем следующие данные:

### Локально:
  1. Исполнитель / Заказчик
    - логин - +7 9652772151
    - пароль - gaV7omeT

  2. Админ
    - логин - +79036668564
    - пароль - iqmGo!945


### В продакшене:

  1. Исполнитель / Заказчик - как в локальной версии
  2. Админ 
    - логин - Dev
    - пароль - 24!@TrcvDe$8


## Как вносим изменения в код:

1. От ветки main создается рабочая ветка;

2. Все изменения вносятся в рабочую ветку. Комитятся в нее (прямые коммиты в ветку main запрещены). 

3. После завершения фичи / фикса создается pull request в ветку main. 

   В случае групповой разработки, происходит code review и потом merge pull request.

4. Для доставки изменения на продакшн необходимо заменить тег версии приложения в терминале в ветке, в которой применены все последние изменения

   Пример: 
   - git tag [v1.1.15]
   - git push origin [v1.1.15]

  Примечание: если требуется откатить версию приложения, то в продакшн сервере в папке docker-compose можно ввести следующую команду

  - TAG=[версия, которую нужно применить] docker compose up -d frontend nginx


## Замена сертификатов SSL в продакшн сервере

1. docker stop nginx
2. sudo certbot certonly --standalone -d iqmanager.org -d www.iqmanager.org
3. sudo cp /etc/letsencrypt/live/iqmanager.org/fullchain.pem /home/iq/certs/iqmanager.org.crt
sudo cp /etc/letsencrypt/live/iqmanager.org/privkey.pem /home/iq/certs/iqmanager.org.key
4. docker start nginx


*Дата обновления: 2025-07-03*