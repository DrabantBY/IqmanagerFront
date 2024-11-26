/* eslint-disable @typescript-eslint/no-unused-vars */


import React, { useState } from 'react';
import { random } from '../utils/random';
// import { IndividualPost } from '../store/Posts/postByIdSlice';
import { CurrenciesMap } from '../utils/currency/getCurrencyIcon';

let lastExtraId = 0;
let lastId = 1;

// enum DeliveryTypes {
//   NO_DELIVERY,
//   FREE_UNLIMITED,
//   FREE_LIMITED_KILOMETER, // если выехал за радиукс плата за км
//   FREE_LIMITED_FIXED, // если выехал за радиукс плата фикс
//   PER_KILOMETER, //  плата за км
//   FIXED,
//   FIXED_AND_PER_KILOMETER, // фикс + за км
//   FIXED_PLUS_FIXED, // платная + плата фикс при выезде за радиус
// }

// enum PostTypes {
//   SERVICES,
//   RENT,
//   TRANSPORT,
//   PRODUCT,
// }
// enum PaymentTypes {
//   FIX,
//   PEOPLE,
//   HOURS,
//   HOURS_AND_FIX,
// }
// enum StatusOrder {
//   WAITING_RESPONSE /** Ждет ответа исполнителя */,
//   ADVANCE_PAYMENT /** Внесен аванс*/,
//   WAITING_PAYMENT /** Ожидание оплаты */,
//   WAITING_FULFILLMENT /** Ожидает исполнения */,
//   EXECUTED /** Исполнено */,
//   NOT_PAID /** Не оплачено */,
//   CANCELED /** Отказано */,
//   REFUND /** Возврат */,
// }
const getImage = () => {
  return `post${random.between(0, 17)}.jpg`;
};
const getPrice = () => {
  const base = random.between(1, 100);
  return base * 100;
};
const getRating = () => {
  return random.between(0, 6);
};

const Test = () => {
  // const generatePhone = () => {
  //   return (
  //     '+7' +
  //     Array.from(Array(10))
  //       .map((i) => random.between(0, 10))
  //       .join('')
  //   );
  // };

  // const generateLoremByLength = (n: number) => {
  //   const arr =
  //     'Lorem ipsum dolor haurit quam cribro qui discere vult sine libro ave caesar morituri a te salutant bis dat qui cito dat lupus non mordet lupum aquila non captat muscas easteregg ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum'.split(
  //       ' ',
  //     );
  //   let res = '';
  //   for (let i = 0; i < n; i++) {
  //     if (i === 0) {
  //       res += arr[0] + ' ';
  //     }
  //     res += arr[Math.floor(Math.random() * arr.length)] + ' ';
  //   }

  //   return res;
  // };

  // const getName = () => {
  //   const names = [
  //     'Ilya',
  //     'Jack',
  //     'Bill',
  //     'Snake',
  //     'James',
  //     'Nancy',
  //     'Dakotah',
  //     'Angelina',
  //   ];
  //   return names[random.between(0, names.length)];
  // };

  const categories = [
    {
      id: 1,
      idParent: 0,
      itsEnd: false,
      image: 'im',
      categoryNames: 'Свадьба',
      history: null,
    },
    {
      id: 2,
      idParent: 0,
      itsEnd: true,
      image: 'im',
      categoryNames: 'Детский праздник',
      history: null,
    },
    {
      id: 3,
      idParent: 0,
      itsEnd: true,
      image: 'im',
      categoryNames: 'Сезонное мероприятие',
      history: null,
    },
    {
      id: 4,
      idParent: 0,
      itsEnd: true,
      image: 'im',
      categoryNames: 'Юбилей, День Рождения',
      history: null,
    },
    {
      id: 5,
      idParent: 0,
      itsEnd: true,
      image: 'im',
      categoryNames: 'Выпускной вечер',
      history: null,
    },
    {
      id: 6,
      idParent: 0,
      itsEnd: true,
      image: 'im',
      categoryNames: 'Звезды',
      history: null,
    },
    {
      id: 7,
      idParent: 0,
      itsEnd: true,
      image: 'im',
      categoryNames: 'Корпоратив',
      history: null,
    },
    {
      id: 8,
      idParent: 0,
      itsEnd: true,
      image: 'im',
      categoryNames: 'Спортивное мероприятие',
      history: null,
    },
    {
      id: 9,
      idParent: 0,
      itsEnd: true,
      image: 'im',
      categoryNames: 'Встреча из роддома',
      history: null,
    },
    {
      id: 10,
      idParent: 0,
      itsEnd: true,
      image: 'im',
      categoryNames: 'Спектакли',
      history: null,
    },
    {
      id: 11,
      idParent: 0,
      itsEnd: true,
      image: 'im',
      categoryNames: 'Бизнес мероприятия',
      history: null,
    },
    {
      id: 12,
      idParent: 0,
      itsEnd: true,
      image: 'im',
      categoryNames: 'Концерт, городской праздник',
      history: null,
    },
    {
      id: 13,
      idParent: 1,
      itsEnd: true,
      image: 'im',
      categoryNames: 'Готовые свадебные предложения',
      history: null,
    },
    {
      id: 14,
      idParent: 1,
      itsEnd: true,
      image: 'im',
      categoryNames: 'Площадки',
      history: null,
    },
    {
      id: 15,
      idParent: 1,
      itsEnd: true,
      image: 'im',
      categoryNames: 'Транспорт',
      history: null,
    },
    {
      id: 16,
      idParent: 1,
      itsEnd: true,
      image: 'im',
      categoryNames: 'Свадебный распорядитель',
      history: null,
    },
  ];

  const funcs = [
    RESTAURANT,
    PRODUCT_DELIVERY,
    PRODUCT_NO_DELIVERY,
    SERVICE_DELIVERY,
    SERVICE_DELIVERY_DOLLAR,
    SERVICE_NO_DELIVERY,
    TRANSPORT,
    CHROMA_KEY,
  ];
  const [on, setOn] = useState(false);
  return (
    <div className="w-full pt-8 h-full min-h-screen box-border px-2 flex flex-col items-center sm:p-8 lg:mx-auto xl:px-0 max-w-8xl ">
      <div className="w-80">
        <button
          onClick={() => {
            console.log(random.between(1, 7));
          }}
          className="p-4 m-4"
        >
          rand
        </button>
        <button
          onClick={() => {
            let res = '';

            const catsToFill = categories
              .filter((cat) => cat.itsEnd)
              .map((item) => item.id);
            catsToFill.forEach((categoryId) => {
              let numAdded = 0;
              while (numAdded < 25) {
                res += `${funcs[random.between(0, 8)](lastId, categoryId)}\n`;
                lastId++;
                numAdded++;
              }
            });
            navigator.clipboard.writeText(res);
            console.log(res);
          }}
        >
          test
        </button>
        <button
          onClick={() => {
            let string = '';
            for (const k of Object.entries(CurrenciesMap)) {
              console.log(k[0]);
              string += `INSERT INTO currency (id) VALUES ('${k[0]}')`;
              string += '\n';
            }
            navigator.clipboard.writeText(string);
          }}
        >
          currencies
        </button>
      </div>
    </div>
  );
};
// const randomAddress = () => {
//   const addresses = [
//     '',
//     'Бауманская 62-66',
//     'Саратовская 18/10',
//     'Оренбургская 17',
//     'Остоженка 24',
//     '1я Машиностроения 4 к1',
//     'Молдагуловой 18',
//   ];
//   return addresses[random.between(0, addresses.length)];
// };

// type DummyDataTypes = IndividualPost & {
//   zip_image: string;
// };

export default Test;

const RESTAURANT = (id: number, cat_id: number) => {
  const image = getImage();
  const price = getPrice();

  const res = `
  INSERT iqmanager.performer_login_data(login, password) VALUES ('perf${id}', 'perf${id}');
  INSERT INTO iqmanager.performer_data(name, last_name, phone, performer_login_data_id) VALUES ('Restaurant', 'Restaurant', '+79998887766', ${id});
  INSERT INTO iqmanager.post(name, image, zip_image, price, price_for_delivery_fix, price_for_delivery_km,title, post_type, payment_type,delivery_type, prepayment, country, region, address, city, id_performer,currency, stars) VALUES ('Restaurant ${id}', '${image}', '${image}', ${price}, 0, 0, 'Хороший ресторан, приемлемые цены, улыбчивый персонал. Будем рады ва свидеть.', 'RENT', 'PEOPLE', 'NO_DELIVERY', 30, 'Россия', 'Москва и Московская обл.', 'Москва, Саратовская 18/10','Москва', ${id}, 'RUB', ${getRating()});

  INSERT INTO iqmanager.category_x_post (category_id, post_id) VALUES ('${cat_id}', '${id}');

  INSERT INTO iqmanager.comment (user_name,text,stars, post_id, date) VALUES ('Pandamob','Lorem ad est mordet duis veniam deserunt aliquip id dolore sed te et proident, excepteur ','5','${id}', '2018-1-16 12:00:00');
  INSERT INTO iqmanager.comment (user_name,text,stars, post_id, date) VALUES ('Pandamob','Lorem ut salutant exercitation anim laboris enim libro nulla muscas a anim cupidatat caesar vult sed captat morituri velit aliqua in quam ut non adipiscing ','4','${id}', '2020-7-11 12:00:00');

  INSERT INTO iqmanager.extra(title, type, post_id) VALUES ('Услуги','SELECT_MULTIPLE', ${id});
  INSERT INTO iqmanager.rates_and_services(name, price, image, extra_id) VALUES ('Шоу акробатов', ${getPrice()}, '', ${++lastExtraId});
  INSERT INTO iqmanager.rates_and_services(name, price, image, extra_id) VALUES ('Крабовый рулет', ${getPrice()}, '', ${lastExtraId});
  INSERT INTO iqmanager.rates_and_services(name, price, image, extra_id) VALUES ('Китайский сервиз', ${getPrice()}, '',${lastExtraId});

  INSERT INTO iqmanager.extra(title, type, post_id) VALUES ('Тариф','SELECT_SINGLE', ${id});
  INSERT INTO iqmanager.rates_and_services(name, price, image, extra_id) VALUES ('3400 за человека', ${getPrice()}, '', ${++lastExtraId});
  INSERT INTO iqmanager.rates_and_services(name, price, image, extra_id) VALUES ('5500 за человека', ${getPrice()}, '', ${lastExtraId});



  INSERT INTO iqmanager.conditions(min_time, max_time, radius, min_person, max_person, additional_price, post_id, ask_for_the_address, ask_the_number_of_people, ask_the_duration) VALUES (1, 12, 20, 1, 50, 100, ${id}, 0, 1, 0);
  INSERT INTO iqmanager.calendar (begin_date,end_date,change_price,status,performer_id) VALUES ('2022-05-15 12:00:00','2022-05-15 16:00:00','0','BUSY', ${id});
  INSERT INTO iqmanager.calendar (begin_date,end_date,change_price,status,performer_id) VALUES ('2022-05-15 00:00:00','2022-05-16 00:00:00','0','BUSY', ${id});
  INSERT INTO iqmanager.calendar (begin_date,end_date,change_price,status,performer_id) VALUES ('2022-05-20 08:00:00','2022-05-20 20:00:00','10','PRICE_UP', ${id});
  INSERT INTO iqmanager.calendar (begin_date,end_date,change_price,status,performer_id) VALUES ('2022-05-21 08:00:00','2022-05-21 20:00:00','20','PRICE_DOWN', ${id});
  INSERT INTO iqmanager.calendar (begin_date,end_date,change_price,status,performer_id) VALUES ('2022-05-21 12:00:00','2022-05-21 20:00:00','25','PRICE_DOWN_FOR_AGENT', ${id});

  INSERT INTO iqmanager.video (path, id_post) VALUES ('https://www.youtube.com/embed/cfiZyG8SNEI', ${id});
  INSERT INTO iqmanager.video (path, id_post) VALUES ('https://www.youtube.com/embed/cfiZyG8SNEI', ${id});
  INSERT INTO iqmanager.video (path, id_post) VALUES ('https://www.youtube.com/embed/cfiZyG8SNEI', ${id});
  INSERT INTO iqmanager.video (path, id_post) VALUES ('https://www.youtube.com/embed/cfiZyG8SNEI', ${id});
  INSERT INTO iqmanager.video (path, id_post) VALUES ('https://www.youtube.com/embed/cfiZyG8SNEI', ${id});

  INSERT INTO iqmanager.images (path, id_post) VALUES ('${image}', ${id});
  INSERT INTO iqmanager.images (path, id_post) VALUES ('${image}', ${id});
  INSERT INTO iqmanager.images (path, id_post) VALUES ('${image}', ${id});
  INSERT INTO iqmanager.images (path, id_post) VALUES ('${image}', ${id});
  INSERT INTO iqmanager.images (path, id_post) VALUES ('${image}', ${id});
  INSERT INTO iqmanager.images (path, id_post) VALUES ('${image}', ${id});
  `;
  return res;
};

const CHROMA_KEY = (id: number, cat_id: number) => {
  const image = getImage();
  const price = getPrice();

  const res = `
  INSERT iqmanager.performer_login_data(login, password) VALUES ('perf${id}', 'perf${id}');
  INSERT INTO iqmanager.performer_data(name, last_name, phone, performer_login_data_id) VALUES ('Chroma Key', 'Chroma Key', '+79998887766', ${id});
  INSERT INTO iqmanager.post(name, image, zip_image, price, price_for_delivery_fix, price_for_delivery_km,title, post_type, payment_type,delivery_type, prepayment, country, region, address, city, id_performer,currency, stars) VALUES ('Chroma Key ${id}', '${image}', '${image}', ${price}, 0, 0, 'Lorem commodo discere dolor vult deserunt quis qui fugiat quis ut mollit sit mollit cito nisi a adipiscing dolor adipiscing dolor nulla id morituri eu laboris est ad easteregg bis qui consectetur sine consequat non adipiscing nostrud non dolore aliqua consectetur sine et amet aquila elit ullamco quam discere aquila pariatur veniam amet fugiat sed qui laborum ex mollit labore fugiat sit cupidatat non non ipsum pariatur ea officia eiusmod pariatur captat reprehenderit consectetur qui in in haurit veniam culpa haurit duis caesar dolor muscas mollit magna ut dat voluptate eiusmod mollit in muscas nostrud tempor nulla aliquip nisi fugiat ut ipsum mordet cribro sit salutant eiusmod non a salutant nisi anim non commodo commodo ut ipsum nostrud eu dat lupum aliquip cupidatat incididunt nisi velit do labore mordet in quam tempor voluptate ut eiusmod in tempor ut muscas in velit easteregg ave discere minim non sine eiusmod voluptate veniam duis ', 'RENT', 'HOURS', 'NO_DELIVERY', 0, 'Россия', 'Москва и Московская обл.', 'Москва, 1-я Машиностроения 4к1','Москва', ${id}, 'RUB', ${getRating()});

  INSERT INTO iqmanager.category_x_post (category_id, post_id) VALUES ('${cat_id}', '${id}');

  INSERT INTO iqmanager.comment (user_name,text,stars, post_id, date) VALUES ('Pandamob','Lorem ad est mordet duis veniam deserunt aliquip id dolore sed te et proident, excepteur ','5','${id}', '2018-1-16 12:00:00');
  INSERT INTO iqmanager.comment (user_name,text,stars, post_id, date) VALUES ('Pandamob','Lorem ut salutant exercitation anim laboris enim libro nulla muscas a anim cupidatat caesar vult sed captat morituri velit aliqua in quam ut non adipiscing ','4','${id}', '2020-7-11 12:00:00');

  INSERT INTO iqmanager.extra(title, type, post_id) VALUES ('Услуги','SELECT_MULTIPLE', ${id});
  INSERT INTO iqmanager.rates_and_services(name, price, image, extra_id) VALUES ('Отпариватель', ${getPrice()}, '${image}', ${++lastExtraId});
  INSERT INTO iqmanager.rates_and_services(name, price, image, extra_id) VALUES ('Студия для звукозаписи', ${getPrice()}, '${image}', ${lastExtraId});
  INSERT INTO iqmanager.rates_and_services(name, price, image, extra_id) VALUES ('Уборка', ${getPrice()}, '${image}',${lastExtraId});
  INSERT INTO iqmanager.rates_and_services(name, price, image, extra_id) VALUES ('Работа оператора', ${getPrice()}, '${image}',${lastExtraId});


  INSERT INTO iqmanager.conditions(min_time, max_time, radius, min_person, max_person, additional_price, post_id, ask_for_the_address, ask_the_number_of_people, ask_the_duration) VALUES (1, 12, 20, 1, 50, 100, ${id}, 0, 1, 1);
  INSERT INTO iqmanager.calendar (begin_date,end_date,change_price,status,performer_id) VALUES ('2022-05-15 12:00:00','2022-05-15 16:00:00','0','BUSY', ${id});
  INSERT INTO iqmanager.calendar (begin_date,end_date,change_price,status,performer_id) VALUES ('2022-05-15 00:00:00','2022-05-16 00:00:00','0','BUSY', ${id});
  INSERT INTO iqmanager.calendar (begin_date,end_date,change_price,status,performer_id) VALUES ('2022-05-20 08:00:00','2022-05-20 20:00:00','10','PRICE_UP', ${id});
  INSERT INTO iqmanager.calendar (begin_date,end_date,change_price,status,performer_id) VALUES ('2022-05-21 08:00:00','2022-05-21 20:00:00','20','PRICE_DOWN', ${id});
  INSERT INTO iqmanager.calendar (begin_date,end_date,change_price,status,performer_id) VALUES ('2022-05-21 12:00:00','2022-05-21 20:00:00','25','PRICE_DOWN_FOR_AGENT', ${id});

  INSERT INTO iqmanager.video (path, id_post) VALUES ('https://www.youtube.com/embed/cfiZyG8SNEI', ${id});

  INSERT INTO iqmanager.images (path, id_post) VALUES ('${image}', ${id});
  INSERT INTO iqmanager.images (path, id_post) VALUES ('${image}', ${id});
  INSERT INTO iqmanager.images (path, id_post) VALUES ('${image}', ${id});

  `;
  return res;
};

const PRODUCT_DELIVERY = (id: number, cat_id: number) => {
  const image = getImage();
  const price = getPrice();

  const res = `
  INSERT iqmanager.performer_login_data(login, password) VALUES ('perf${id}', 'perf');
  INSERT INTO iqmanager.performer_data(name, last_name, phone, performer_login_data_id) VALUES ('Product', 'Product', '+79998887766', ${id});
  INSERT INTO iqmanager.post(name, image, zip_image, price, price_for_delivery_fix, price_for_delivery_km,title, post_type, payment_type,delivery_type, prepayment, country, region, address, city, id_performer,currency, stars) VALUES ('PRODUCT WITH DELIVERY ${id}', '${image}', '${image}', ${price}, 500, 20, 'Lorem commodo discere dolor vult deserunt quis qui fugiat quis ut mollit sit mollit cito nisi a adipiscing dolor adipiscing dolor nulla id morituri eu laboris est ad easteregg bis qui consectetur sine consequat non adipiscing nostrud non dolore aliqua consectetur sine et amet aquila elit ullamco quam discere aquila pariatur veniam amet fugiat sed qui laborum ex mollit labore fugiat sit cupidatat non non ipsum pariatur ea officia eiusmod pariatur captat reprehenderit consectetur qui in in haurit veniam culpa haurit duis caesar dolor muscas mollit magna ut dat voluptate eiusmod mollit in muscas nostrud tempor nulla aliquip nisi fugiat ut ipsum mordet cribro sit salutant eiusmod non a salutant nisi anim non commodo commodo ut ipsum nostrud eu dat lupum aliquip cupidatat incididunt nisi velit do labore mordet in quam tempor voluptate ut eiusmod in tempor ut muscas in velit easteregg ave discere minim non sine eiusmod voluptate veniam duis ', 'PRODUCT', 'FIX', 'FIXED_AND_PER_KILOMETER', 0, 'Россия', 'Москва и Московская обл.', 'Москва, 1-я Машиностроения 4к1','Москва', ${id}, 'RUB', ${getRating()});

  INSERT INTO iqmanager.category_x_post (category_id, post_id) VALUES ('${cat_id}', '${id}');

  INSERT INTO iqmanager.comment (user_name,text,stars, post_id, date) VALUES ('Pandamob','Lorem ad est mordet duis veniam deserunt aliquip id dolore sed te et proident, excepteur ','5','${id}', '2018-1-16 12:00:00');
  INSERT INTO iqmanager.comment (user_name,text,stars, post_id, date) VALUES ('Pandamob','Lorem ut salutant exercitation anim laboris enim libro nulla muscas a anim cupidatat caesar vult sed captat morituri velit aliqua in quam ut non adipiscing2','4','${id}', '2020-7-11 12:00:00');



  INSERT INTO iqmanager.conditions(min_time, max_time, radius, min_person, max_person, additional_price, post_id, ask_for_the_address, ask_the_number_of_people, ask_the_duration) VALUES (1, 12, 5, 1, 50, 100, ${id}, 1, 0, 0);
  INSERT INTO iqmanager.calendar (begin_date,end_date,change_price,status,performer_id) VALUES ('2022-05-15 12:00:00','2022-05-15 16:00:00','0','BUSY', ${id});
  INSERT INTO iqmanager.calendar (begin_date,end_date,change_price,status,performer_id) VALUES ('2022-05-15 00:00:00','2022-05-16 00:00:00','0','BUSY', ${id});
  INSERT INTO iqmanager.calendar (begin_date,end_date,change_price,status,performer_id) VALUES ('2022-05-20 08:00:00','2022-05-20 20:00:00','10','PRICE_UP', ${id});
  INSERT INTO iqmanager.calendar (begin_date,end_date,change_price,status,performer_id) VALUES ('2022-05-21 08:00:00','2022-05-21 20:00:00','20','PRICE_DOWN', ${id});
  INSERT INTO iqmanager.calendar (begin_date,end_date,change_price,status,performer_id) VALUES ('2022-05-21 12:00:00','2022-05-21 20:00:00','25','PRICE_DOWN_FOR_AGENT', ${id});

  INSERT INTO iqmanager.images (path, id_post) VALUES ('${image}', ${id});
  `;
  return res;
};

const PRODUCT_NO_DELIVERY = (id: number, cat_id: number) => {
  const image = getImage();
  const price = getPrice();

  const res = `
  INSERT iqmanager.performer_login_data(login, password) VALUES ('perf${id}', 'perf');
  INSERT INTO iqmanager.performer_data(name, last_name, phone, performer_login_data_id) VALUES ('Product', 'Product', '+79998887766', ${id});
  INSERT INTO iqmanager.post(name, image, zip_image, price, price_for_delivery_fix, price_for_delivery_km,title, post_type, payment_type,delivery_type, prepayment, country, region, address, city, id_performer,currency, stars) VALUES ('PRODUCT NO DELIVERY ${id}', '${image}', '${image}', ${price}, 0, 0, 'Lorem commodo discere dolor vult deserunt quis qui fugiat quis ut mollit sit mollit cito nisi a adipiscing dolor adipiscing dolor nulla id morituri eu laboris est ad easteregg bis qui consectetur sine consequat non adipiscing nostrud non dolore aliqua consectetur sine et amet aquila elit ullamco quam discere aquila pariatur veniam amet fugiat sed qui laborum ex mollit labore fugiat sit cupidatat non non ipsum pariatur ea officia eiusmod pariatur captat reprehenderit consectetur qui in in haurit veniam culpa haurit duis caesar dolor muscas mollit magna ut dat voluptate eiusmod mollit in muscas nostrud tempor nulla aliquip nisi fugiat ut ipsum mordet cribro sit salutant eiusmod non a salutant nisi anim non commodo commodo ut ipsum nostrud eu dat lupum aliquip cupidatat incididunt nisi velit do labore mordet in quam tempor voluptate ut eiusmod in tempor ut muscas in velit easteregg ave discere minim non sine eiusmod voluptate veniam duis ', 'PRODUCT', 'FIX', 'NO_DELIVERY', 0, 'Россия', 'Москва и Московская обл.', 'Москва, 1-я Машиностроения 4к1','Москва', ${id}, 'RUB', ${getRating()});

  INSERT INTO iqmanager.category_x_post (category_id, post_id) VALUES ('${cat_id}', '${id}');

  INSERT INTO iqmanager.comment (user_name,text,stars, post_id, date) VALUES ('Pandamob','Lorem ad est mordet duis veniam deserunt aliquip id dolore sed te et proident, excepteur ','5','${id}', '2018-1-16 12:00:00');
  INSERT INTO iqmanager.comment (user_name,text,stars, post_id, date) VALUES ('Pandamob','Lorem ut salutant exercitation anim laboris enim libro nulla muscas a anim cupidatat caesar vult sed captat morituri velit aliqua in quam ut non adipiscing2','4','${id}', '2020-7-11 12:00:00');



  INSERT INTO iqmanager.conditions(min_time, max_time, radius, min_person, max_person, additional_price, post_id, ask_for_the_address, ask_the_number_of_people, ask_the_duration) VALUES (1, 12, 5, 1, 50, 100, ${id}, 0, 0, 0);
  INSERT INTO iqmanager.calendar (begin_date,end_date,change_price,status,performer_id) VALUES ('2022-05-15 12:00:00','2022-05-15 16:00:00','0','BUSY', ${id});
  INSERT INTO iqmanager.calendar (begin_date,end_date,change_price,status,performer_id) VALUES ('2022-05-15 00:00:00','2022-05-16 00:00:00','0','BUSY', ${id});
  INSERT INTO iqmanager.calendar (begin_date,end_date,change_price,status,performer_id) VALUES ('2022-05-20 08:00:00','2022-05-20 20:00:00','10','PRICE_UP', ${id});
  INSERT INTO iqmanager.calendar (begin_date,end_date,change_price,status,performer_id) VALUES ('2022-05-21 08:00:00','2022-05-21 20:00:00','20','PRICE_DOWN', ${id});
  INSERT INTO iqmanager.calendar (begin_date,end_date,change_price,status,performer_id) VALUES ('2022-05-21 12:00:00','2022-05-21 20:00:00','25','PRICE_DOWN_FOR_AGENT', ${id});

  INSERT INTO iqmanager.images (path, id_post) VALUES ('${image}', ${id});
  `;

  return res;
};

const SERVICE_DELIVERY = (id: number, cat_id: number) => {
  const image = getImage();
  const price = getPrice();

  const res = `
  INSERT iqmanager.performer_login_data(login, password) VALUES ('perf${id}', 'perf');
  INSERT INTO iqmanager.performer_data(name, last_name, phone, performer_login_data_id) VALUES ('Service', 'Service', '+79998887766', ${id});
  INSERT INTO iqmanager.post(name, image, zip_image, price, price_for_delivery_fix, price_for_delivery_km,title, post_type, payment_type,delivery_type, prepayment, country, region, address, city, id_performer, currency, stars) VALUES ('SERVICE DELIVERY ${id}', '${image}', '${image}', ${price}, 1000, 0, 'Lorem commodo discere dolor vult deserunt quis qui fugiat quis ut mollit sit mollit cito nisi a adipiscing dolor adipiscing dolor nulla id morituri eu laboris est ad easteregg bis qui consectetur sine consequat non adipiscing nostrud non dolore aliqua consectetur sine et amet aquila elit ullamco quam discere aquila pariatur veniam amet fugiat sed qui laborum ex mollit labore fugiat sit cupidatat non non ipsum pariatur ea officia eiusmod pariatur captat reprehenderit consectetur qui in in haurit veniam culpa haurit duis caesar dolor muscas mollit magna ut dat voluptate eiusmod mollit in muscas nostrud tempor nulla aliquip nisi fugiat ut ipsum mordet cribro sit salutant eiusmod non a salutant nisi anim non commodo commodo ut ipsum nostrud eu dat lupum aliquip cupidatat incididunt nisi velit do labore mordet in quam tempor voluptate ut eiusmod in tempor ut muscas in velit easteregg ave discere minim non sine eiusmod voluptate veniam duis ', 'SERVICES', 'HOURS', 'FIXED', 30, 'Россия', 'Москва и Московская обл.', 'Москва, Саратовская 18/10','Москва', ${id}, 'RUB', ${getRating()});

  INSERT INTO iqmanager.category_x_post (category_id, post_id) VALUES ('${cat_id}', '${id}');

  INSERT INTO iqmanager.comment (user_name,text,stars, post_id, date) VALUES ('Pandamob','Lorem ad est mordet duis veniam deserunt aliquip id dolore sed te et proident, excepteur ','5','${id}', '2018-1-16 12:00:00');
  INSERT INTO iqmanager.comment (user_name,text,stars, post_id, date) VALUES ('Pandamob','Lorem ut salutant exercitation anim laboris enim libro nulla muscas a anim cupidatat caesar vult sed captat morituri velit aliqua in quam ut non adipiscing ','4','${id}', '2020-7-11 12:00:00');

  INSERT INTO iqmanager.extra(title, type, post_id) VALUES ('Услуги','SELECT_MULTIPLE', ${id});
  INSERT INTO iqmanager.rates_and_services(name, price, image, extra_id) VALUES ('Песня', ${getPrice()}, '', ${++lastExtraId});
  INSERT INTO iqmanager.rates_and_services(name, price, image, extra_id) VALUES ('Танец', ${getPrice()}, '', ${lastExtraId});
  INSERT INTO iqmanager.rates_and_services(name, price, image, extra_id) VALUES ('Песня и танец', ${getPrice()}, '',${lastExtraId});

  INSERT INTO iqmanager.extra(title, type, post_id) VALUES ('Тариф','SELECT_SINGLE', ${id});
  INSERT INTO iqmanager.rates_and_services(name, price, image, extra_id) VALUES ('Костюм кролика', ${getPrice()}, '', ${++lastExtraId});
  INSERT INTO iqmanager.rates_and_services(name, price, image, extra_id) VALUES ('Костюм волка', ${getPrice()}, '', ${lastExtraId});

  INSERT INTO iqmanager.conditions(min_time, max_time, radius, min_person, max_person, additional_price, post_id, ask_for_the_address, ask_the_number_of_people, ask_the_duration) VALUES (1, 4, 20, 0, 0, 100, ${id}, 1, 0, 1);
  INSERT INTO iqmanager.calendar (begin_date,end_date,change_price,status,performer_id) VALUES ('2022-05-15 12:00:00','2022-05-15 16:00:00','0','BUSY', ${id});
  INSERT INTO iqmanager.calendar (begin_date,end_date,change_price,status,performer_id) VALUES ('2022-05-15 00:00:00','2022-05-16 00:00:00','0','BUSY', ${id});
  INSERT INTO iqmanager.calendar (begin_date,end_date,change_price,status,performer_id) VALUES ('2022-05-20 08:00:00','2022-05-20 20:00:00','10','PRICE_UP', ${id});
  INSERT INTO iqmanager.calendar (begin_date,end_date,change_price,status,performer_id) VALUES ('2022-05-21 08:00:00','2022-05-21 20:00:00','20','PRICE_DOWN', ${id});
  INSERT INTO iqmanager.calendar (begin_date,end_date,change_price,status,performer_id) VALUES ('2022-05-21 12:00:00','2022-05-21 20:00:00','25','PRICE_DOWN_FOR_AGENT', ${id});

  INSERT INTO iqmanager.video (path, id_post) VALUES ('https://www.youtube.com/embed/cfiZyG8SNEI', ${id});
  INSERT INTO iqmanager.video (path, id_post) VALUES ('https://www.youtube.com/embed/cfiZyG8SNEI', ${id});
  INSERT INTO iqmanager.video (path, id_post) VALUES ('https://www.youtube.com/embed/cfiZyG8SNEI', ${id});
  INSERT INTO iqmanager.video (path, id_post) VALUES ('https://www.youtube.com/embed/cfiZyG8SNEI', ${id});
  INSERT INTO iqmanager.video (path, id_post) VALUES ('https://www.youtube.com/embed/cfiZyG8SNEI', ${id});

  INSERT INTO iqmanager.images (path, id_post) VALUES ('${image}', ${id});
  INSERT INTO iqmanager.images (path, id_post) VALUES ('${image}', ${id});
  INSERT INTO iqmanager.images (path, id_post) VALUES ('${image}', ${id});
  INSERT INTO iqmanager.images (path, id_post) VALUES ('${image}', ${id});
  INSERT INTO iqmanager.images (path, id_post) VALUES ('${image}', ${id});
  INSERT INTO iqmanager.images (path, id_post) VALUES ('${image}', ${id});
  `;
  return res;
};

const SERVICE_NO_DELIVERY = (id: number, cat_id: number) => {
  const image = getImage();
  const price = getPrice();

  const res = `
 INSERT iqmanager.performer_login_data(login, password) VALUES ('perf${id}', 'perf');
 INSERT INTO iqmanager.performer_data(name, last_name, phone, performer_login_data_id) VALUES ('Service', 'Service', '+79998887766', ${id});
 INSERT INTO iqmanager.post(name, image, zip_image, price, price_for_delivery_fix, price_for_delivery_km,title, post_type, payment_type,delivery_type, prepayment, country, region, address, city, id_performer,currency, stars) VALUES ('SERVICE NO DELIVERY', '${image}', '${image}', ${price}, 0, 0, 'Lorem commodo discere dolor vult deserunt quis qui fugiat quis ut mollit sit mollit cito nisi a adipiscing dolor adipiscing dolor nulla id morituri eu laboris est ad easteregg bis qui consectetur sine consequat non adipiscing nostrud non dolore aliqua consectetur sine et amet aquila elit ullamco quam discere aquila pariatur veniam amet fugiat sed qui laborum ex mollit labore fugiat sit cupidatat non non ipsum pariatur ea officia eiusmod pariatur captat reprehenderit consectetur qui in in haurit veniam culpa haurit duis caesar dolor muscas mollit magna ut dat voluptate eiusmod mollit in muscas nostrud tempor nulla aliquip nisi fugiat ut ipsum mordet cribro sit salutant eiusmod non a salutant nisi anim non commodo commodo ut ipsum nostrud eu dat lupum aliquip cupidatat incididunt nisi velit do labore mordet in quam tempor voluptate ut eiusmod in tempor ut muscas in velit easteregg ave discere minim non sine eiusmod voluptate veniam duis ', 'SERVICES', 'HOURS', 'NO_DELIVERY', 30, 'Россия', 'Москва и Московская обл.', 'Москва, Саратовская 18/10','Москва', ${id}, 'RUB', ${getRating()});

 INSERT INTO iqmanager.category_x_post (category_id, post_id) VALUES ('${cat_id}', '${id}');

 INSERT INTO iqmanager.comment (user_name,text,stars, post_id, date) VALUES ('Pandamob','Lorem ad est mordet duis veniam deserunt aliquip id dolore sed te et proident, excepteur ','5','${id}', '2018-1-16 12:00:00');
 INSERT INTO iqmanager.comment (user_name,text,stars, post_id, date) VALUES ('Pandamob','Lorem ut salutant exercitation anim laboris enim libro nulla muscas a anim cupidatat caesar vult sed captat morituri velit aliqua in quam ut non adipiscing ','4','${id}', '2020-7-11 12:00:00');

 INSERT INTO iqmanager.extra(title, type, post_id) VALUES ('Услуги','SELECT_MULTIPLE', ${id});
 INSERT INTO iqmanager.rates_and_services(name, price, image, extra_id) VALUES ('Песня', ${getPrice()}, '', ${++lastExtraId});
 INSERT INTO iqmanager.rates_and_services(name, price, image, extra_id) VALUES ('Танец', ${getPrice()}, '', ${lastExtraId});
 INSERT INTO iqmanager.rates_and_services(name, price, image, extra_id) VALUES ('Песня и танец', ${getPrice()}, '',${lastExtraId});

 INSERT INTO iqmanager.extra(title, type, post_id) VALUES ('Тариф','SELECT_SINGLE', ${id});
 INSERT INTO iqmanager.rates_and_services(name, price, image, extra_id) VALUES ('Костюм кролика', ${getPrice()}, '', ${++lastExtraId});
 INSERT INTO iqmanager.rates_and_services(name, price, image, extra_id) VALUES ('Костюм волка', ${getPrice()}, '', ${lastExtraId});



 INSERT INTO iqmanager.conditions(min_time, max_time, radius, min_person, max_person, additional_price, post_id, ask_for_the_address, ask_the_number_of_people, ask_the_duration) VALUES (1, 4, 20, 0, 0, 100, ${id}, 1, 0, 1);
 INSERT INTO iqmanager.calendar (begin_date,end_date,change_price,status,performer_id) VALUES ('2022-05-15 12:00:00','2022-05-15 16:00:00','0','BUSY', ${id});
 INSERT INTO iqmanager.calendar (begin_date,end_date,change_price,status,performer_id) VALUES ('2022-05-15 00:00:00','2022-05-16 00:00:00','0','BUSY', ${id});
 INSERT INTO iqmanager.calendar (begin_date,end_date,change_price,status,performer_id) VALUES ('2022-05-20 08:00:00','2022-05-20 20:00:00','10','PRICE_UP', ${id});
 INSERT INTO iqmanager.calendar (begin_date,end_date,change_price,status,performer_id) VALUES ('2022-05-21 08:00:00','2022-05-21 20:00:00','20','PRICE_DOWN', ${id});
 INSERT INTO iqmanager.calendar (begin_date,end_date,change_price,status,performer_id) VALUES ('2022-05-21 12:00:00','2022-05-21 20:00:00','25','PRICE_DOWN_FOR_AGENT', ${id});

 INSERT INTO iqmanager.video (path, id_post) VALUES ('https://www.youtube.com/embed/cfiZyG8SNEI', ${id});
 INSERT INTO iqmanager.video (path, id_post) VALUES ('https://www.youtube.com/embed/cfiZyG8SNEI', ${id});
 INSERT INTO iqmanager.video (path, id_post) VALUES ('https://www.youtube.com/embed/cfiZyG8SNEI', ${id});
 INSERT INTO iqmanager.video (path, id_post) VALUES ('https://www.youtube.com/embed/cfiZyG8SNEI', ${id});
 INSERT INTO iqmanager.video (path, id_post) VALUES ('https://www.youtube.com/embed/cfiZyG8SNEI', ${id});

 INSERT INTO iqmanager.images (path, id_post) VALUES ('${image}', ${id});
 INSERT INTO iqmanager.images (path, id_post) VALUES ('${image}', ${id});
 INSERT INTO iqmanager.images (path, id_post) VALUES ('${image}', ${id});
 INSERT INTO iqmanager.images (path, id_post) VALUES ('${image}', ${id});
 INSERT INTO iqmanager.images (path, id_post) VALUES ('${image}', ${id});
 INSERT INTO iqmanager.images (path, id_post) VALUES ('${image}', ${id});
 `;
  return res;
};

const SERVICE_DELIVERY_DOLLAR = (id: number, cat_id: number) => {
  const image = getImage();
  const price = getPrice();

  const res = `
  INSERT iqmanager.performer_login_data(login, password) VALUES ('perf${id}', 'perf');
  INSERT INTO iqmanager.performer_data(name, last_name, phone, performer_login_data_id) VALUES ('Service dollar ${id}', 'Service', '+79998887766', ${id});
  INSERT INTO iqmanager.post(name, image, zip_image, price, price_for_delivery_fix, price_for_delivery_km,title, post_type, payment_type,delivery_type, prepayment, country, region, address, city, id_performer, currency, stars) VALUES ('SERVICE DELIVERY DOLLAR', '${image}', '${image}', ${price}, 1000, 0, 'Lorem commodo discere dolor vult deserunt quis qui fugiat quis ut mollit sit mollit cito nisi a adipiscing dolor adipiscing dolor nulla id morituri eu laboris est ad easteregg bis qui consectetur sine consequat non adipiscing nostrud non dolore aliqua consectetur sine et amet aquila elit ullamco quam discere aquila pariatur veniam amet fugiat sed qui laborum ex mollit labore fugiat sit cupidatat non non ipsum pariatur ea officia eiusmod pariatur captat reprehenderit consectetur qui in in haurit veniam culpa haurit duis caesar dolor muscas mollit magna ut dat voluptate eiusmod mollit in muscas nostrud tempor nulla aliquip nisi fugiat ut ipsum mordet cribro sit salutant eiusmod non a salutant nisi anim non commodo commodo ut ipsum nostrud eu dat lupum aliquip cupidatat incididunt nisi velit do labore mordet in quam tempor voluptate ut eiusmod in tempor ut muscas in velit easteregg ave discere minim non sine eiusmod voluptate veniam duis ', 'SERVICES', 'HOURS', 'FIXED', 30, 'Россия', 'Москва и Московская обл.', 'Москва, Саратовская 18/10','Москва', ${id}, 'USD', ${getRating()});

  INSERT INTO iqmanager.category_x_post (category_id, post_id) VALUES ('${cat_id}', '${id}');

  INSERT INTO iqmanager.comment (user_name,text,stars, post_id, date) VALUES ('Pandamob','Lorem ad est mordet duis veniam deserunt aliquip id dolore sed te et proident, excepteur ','5','${id}', '2018-1-16 12:00:00');
  INSERT INTO iqmanager.comment (user_name,text,stars, post_id, date) VALUES ('Pandamob','Lorem ut salutant exercitation anim laboris enim libro nulla muscas a anim cupidatat caesar vult sed captat morituri velit aliqua in quam ut non adipiscing ','4','${id}', '2020-7-11 12:00:00');

  INSERT INTO iqmanager.extra(title, type, post_id) VALUES ('Услуги','SELECT_MULTIPLE', ${id});
  INSERT INTO iqmanager.rates_and_services(name, price, image, extra_id) VALUES ('Песня', ${getPrice()}, '', ${++lastExtraId});
  INSERT INTO iqmanager.rates_and_services(name, price, image, extra_id) VALUES ('Танец', ${getPrice()}, '', ${lastExtraId});
  INSERT INTO iqmanager.rates_and_services(name, price, image, extra_id) VALUES ('Песня и танец', ${getPrice()}, '',${lastExtraId});

  INSERT INTO iqmanager.extra(title, type, post_id) VALUES ('Тариф','SELECT_SINGLE', ${id});
  INSERT INTO iqmanager.rates_and_services(name, price, image, extra_id) VALUES ('Костюм кролика', ${getPrice()}, '', ${++lastExtraId});
  INSERT INTO iqmanager.rates_and_services(name, price, image, extra_id) VALUES ('Костюм волка', ${getPrice()}, '', ${lastExtraId});

  INSERT INTO iqmanager.conditions(min_time, max_time, radius, min_person, max_person, additional_price, post_id, ask_for_the_address, ask_the_number_of_people, ask_the_duration) VALUES (1, 4, 20, 0, 0, 100, ${id}, 1, 0, 1);
  INSERT INTO iqmanager.calendar (begin_date,end_date,change_price,status,performer_id) VALUES ('2022-05-15 12:00:00','2022-05-15 16:00:00','0','BUSY', ${id});
  INSERT INTO iqmanager.calendar (begin_date,end_date,change_price,status,performer_id) VALUES ('2022-05-15 00:00:00','2022-05-16 00:00:00','0','BUSY', ${id});
  INSERT INTO iqmanager.calendar (begin_date,end_date,change_price,status,performer_id) VALUES ('2022-05-20 08:00:00','2022-05-20 20:00:00','10','PRICE_UP', ${id});
  INSERT INTO iqmanager.calendar (begin_date,end_date,change_price,status,performer_id) VALUES ('2022-05-21 08:00:00','2022-05-21 20:00:00','20','PRICE_DOWN', ${id});
  INSERT INTO iqmanager.calendar (begin_date,end_date,change_price,status,performer_id) VALUES ('2022-05-21 12:00:00','2022-05-21 20:00:00','25','PRICE_DOWN_FOR_AGENT', ${id});

  INSERT INTO iqmanager.video (path, id_post) VALUES ('https://www.youtube.com/embed/cfiZyG8SNEI', ${id});
  INSERT INTO iqmanager.video (path, id_post) VALUES ('https://www.youtube.com/embed/cfiZyG8SNEI', ${id});
  INSERT INTO iqmanager.video (path, id_post) VALUES ('https://www.youtube.com/embed/cfiZyG8SNEI', ${id});
  INSERT INTO iqmanager.video (path, id_post) VALUES ('https://www.youtube.com/embed/cfiZyG8SNEI', ${id});
  INSERT INTO iqmanager.video (path, id_post) VALUES ('https://www.youtube.com/embed/cfiZyG8SNEI', ${id});

  INSERT INTO iqmanager.images (path, id_post) VALUES ('${image}', ${id});
  INSERT INTO iqmanager.images (path, id_post) VALUES ('${image}', ${id});
  INSERT INTO iqmanager.images (path, id_post) VALUES ('${image}', ${id});
  INSERT INTO iqmanager.images (path, id_post) VALUES ('${image}', ${id});
  INSERT INTO iqmanager.images (path, id_post) VALUES ('${image}', ${id});
  INSERT INTO iqmanager.images (path, id_post) VALUES ('${image}', ${id});
  `;
  return res;
};

const TRANSPORT = (id: number, cat_id: number) => {
  const image = getImage();
  const price = getPrice();
  const res = `
  INSERT iqmanager.performer_login_data(login, password) VALUES ('perf${id}', 'perf');
  INSERT INTO iqmanager.performer_data(name, last_name, phone, performer_login_data_id) VALUES ('TRANSPORT ${id}', 'TRANSPORT', '+79898887766', ${id});
  INSERT INTO iqmanager.post(name, image, zip_image, price, price_for_delivery_fix, price_for_delivery_km,title, post_type, payment_type,delivery_type, prepayment, country, region, address, city, id_performer, currency, stars) VALUES ('Transport 1', '${image}', '${image}', ${price}, 1000, 0, 'Lorem commodo discere dolor vult deserunt quis qui fugiat quis ut mollit sit mollit cito nisi a adipiscing dolor adipiscing dolor nulla id morituri eu laboris est ad easteregg bis qui consectetur sine consequat non adipiscing nostrud non dolore aliqua consectetur sine et amet aquila elit ullamco quam discere aquila pariatur veniam amet fugiat sed qui laborum ex mollit labore fugiat sit cupidatat non non ipsum pariatur ea officia eiusmod pariatur captat reprehenderit consectetur qui in in haurit veniam culpa haurit duis caesar dolor muscas mollit magna ut dat voluptate eiusmod mollit in muscas nostrud tempor nulla aliquip nisi fugiat ut ipsum mordet cribro sit salutant eiusmod non a salutant nisi anim non commodo commodo ut ipsum nostrud eu dat lupum aliquip cupidatat incididunt nisi velit do labore mordet in quam tempor voluptate ut eiusmod in tempor ut muscas in velit easteregg ave discere minim non sine eiusmod voluptate veniam duis ', 'TRANSPORT', 'HOURS', 'FIXED', 30, 'Россия', 'Москва и Московская обл.', 'Москва, Саратовская 18/10','Москва', ${id}, 'RUB', ${getRating()});

  INSERT INTO iqmanager.category_x_post (category_id, post_id) VALUES ('${cat_id}', '${id}');

  INSERT INTO iqmanager.comment (user_name,text,stars, post_id, date) VALUES ('Pandamob','Lorem ad est mordet duis veniam deserunt aliquip id dolore sed te et proident, excepteur ','5','${id}', '2018-1-16 12:00:00');
  INSERT INTO iqmanager.comment (user_name,text,stars, post_id, date) VALUES ('Pandamob','Lorem ut salutant exercitation anim laboris enim libro nulla muscas a anim cupidatat caesar vult sed captat morituri velit aliqua in quam ut non adipiscing ','4','${id}', '2020-7-11 12:00:00');
  INSERT INTO iqmanager.comment (user_name,text,stars, post_id, date) VALUES ('Pandamob','Lorem ut salutant exercitation anim laboris enim libro nulla muscas a anim cupidatat caesar vult sed captat morituri velit aliqua in quam ut non adipiscing ','4','${id}', '2020-7-11 12:00:00');



  INSERT INTO iqmanager.extra(title, type, post_id) VALUES ('Тариф','SELECT_SINGLE', ${id});
  INSERT INTO iqmanager.rates_and_services(name, price, image, extra_id) VALUES ('Базовый', ${getPrice()}, '', ${++lastExtraId});
  INSERT INTO iqmanager.rates_and_services(name, price, image, extra_id) VALUES ('Люкс', ${getPrice()}, '', ${lastExtraId});

  INSERT INTO iqmanager.conditions(min_time, max_time, radius, min_person, max_person, additional_price, post_id, ask_for_the_address, ask_the_number_of_people, ask_the_duration) VALUES (1, 12, 20, 0, 0, 100, ${id}, 1, 1, 1);
  INSERT INTO iqmanager.calendar (begin_date,end_date,change_price,status,performer_id) VALUES ('2022-05-15 12:00:00','2022-05-15 16:00:00','0','BUSY', ${id});
  INSERT INTO iqmanager.calendar (begin_date,end_date,change_price,status,performer_id) VALUES ('2022-05-15 00:00:00','2022-05-16 00:00:00','0','BUSY', ${id});
  INSERT INTO iqmanager.calendar (begin_date,end_date,change_price,status,performer_id) VALUES ('2022-05-20 08:00:00','2022-05-20 20:00:00','10','PRICE_UP', ${id});
  INSERT INTO iqmanager.calendar (begin_date,end_date,change_price,status,performer_id) VALUES ('2022-05-21 08:00:00','2022-05-21 20:00:00','20','PRICE_DOWN', ${id});
  INSERT INTO iqmanager.calendar (begin_date,end_date,change_price,status,performer_id) VALUES ('2022-05-21 12:00:00','2022-05-21 20:00:00','25','PRICE_DOWN_FOR_AGENT', ${id});

  INSERT INTO iqmanager.video (path, id_post) VALUES ('https://www.youtube.com/embed/cfiZyG8SNEI', ${id});
  INSERT INTO iqmanager.video (path, id_post) VALUES ('https://www.youtube.com/embed/cfiZyG8SNEI', ${id});
  INSERT INTO iqmanager.video (path, id_post) VALUES ('https://www.youtube.com/embed/cfiZyG8SNEI', ${id});
  INSERT INTO iqmanager.video (path, id_post) VALUES ('https://www.youtube.com/embed/cfiZyG8SNEI', ${id});
  INSERT INTO iqmanager.video (path, id_post) VALUES ('https://www.youtube.com/embed/cfiZyG8SNEI', ${id});

  INSERT INTO iqmanager.images (path, id_post) VALUES ('${image}', ${id});
  INSERT INTO iqmanager.images (path, id_post) VALUES ('${image}', ${id});
  INSERT INTO iqmanager.images (path, id_post) VALUES ('${image}', ${id});
  INSERT INTO iqmanager.images (path, id_post) VALUES ('${image}', ${id});
  INSERT INTO iqmanager.images (path, id_post) VALUES ('${image}', ${id});
  INSERT INTO iqmanager.images (path, id_post) VALUES ('${image}', ${id});
  `;
  return res;
};
