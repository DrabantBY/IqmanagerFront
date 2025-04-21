import 'cypress-localstorage-commands';
enum DeliveryTypes {
  NO_DELIVERY = 'NO_DELIVERY',
  FREE_UNLIMITED = 'FREE_UNLIMITED',
  FREE_LIMITED_KILOMETER = 'FREE_LIMITED_KILOMETER', // если выехал за радиукс плата за км
  FREE_LIMITED_FIXED = 'FREE_LIMITED_FIXED', // если выехал за радиукс плата фикс
  PER_KILOMETER = 'PER_KILOMETER', //  плата за км
  FIXED = 'FIXED',
  FIXED_AND_PER_KILOMETER = 'FIXED_AND_PER_KILOMETER', // фикс + за км
  FIXED_PLUS_FIXED = 'FIXED_PLUS_FIXED', // платная + плата фикс при выезде за радиус
}

enum PostTypes {
  SERVICES = 'SERVICES',
  RENT = 'RENT',
  TRANSPORT = 'TRANSPORT',
  PRODUCT = 'PRODUCT',
}
enum PaymentTypes {
  FIX = 'FIX',
  PEOPLE = 'PEOPLE',
  HOURS = 'HOURS',
  HOURS_AND_FIX = 'HOURS_AND_FIX',
}
enum PaymentMethods {
  SBERBANK = 'SBERBANK',
  BANK_ACCOUNT = 'BANK_ACCOUNT',
  MANDARINPAY = 'MANDARINPAY',
}
enum StatusOrder {
  WAITING_RESPONSE = 'WAITING_RESPONSE' /** Ждет ответа исполнителя */,
  ADVANCE_PAYMENT = 'ADVANCE_PAYMENT' /** Внесен аванс*/,
  WAITING_PAYMENT = 'WAITING_PAYMENT' /** Ожидание оплаты */,
  WAITING_FULFILLMENT = 'WAITING_FULFILLMENT' /** Ожидает исполнения */,
  EXECUTED = 'EXECUTED' /** Исполнено */,
  NOT_PAID = 'NOT_PAID' /** Не оплачено */,
  CANCELED = 'CANCELED' /** Отказано */,
  REFUND = 'REFUND' /** Возврат */,
}

enum ExtraTypesEnum {
  SELECT_SINGLE = 'SELECT_SINGLE',
  SELECT_MULTIPLE = 'SELECT_MULTIPLE',
}
type lsFavoritesType = {
  loggedIn: {
    ids: number[];
    data: LoggedInFavoriteItem[];
  };
  offline: {
    ids: number[];
    data: OfflineFavoriteItem[];
  };
};
type OfflineFavoriteItem = Post;
interface Post {
  id: number;
  name: string;
  title: string;
  image: string;
  address: string | null;
  see: string | null;
  stars: number;
  price: number;
}
type LoggedInFavoriteItem = Post & {
  views?: number;
  like?: boolean;
  status?: boolean;
  postType?: PostTypes;
  paymentType?: PaymentTypes;
  prepayment?: number;
  deliveryType?: DeliveryTypes;
  country?: string;
  region?: string;
  city?: string | null;
};
describe('test if local storage favorites work ok', () => {
  beforeEach(() => {
    // Cypress starts out with a blank slate for each test
    // so we must tell it to visit our website with the `cy.visit()` command.
    // Since we want to visit the same URL at the start of all our tests,
    // we include it in our beforeEach function so that it runs before each test

    cy.clearLocalStorage();
    cy.visit('/', {
      onBeforeLoad(win) {
        win.localStorage.setItem('lsLanguage', `"ru"`);
        win.localStorage.setItem(
          'lsLocation',
          `{"country":"Россия","region":"Москва и Московская обл.","city":"Москва"}`,
        );
      },
    });
    // cy.setLocalStorage('lsLanguage', `"ru"`);
    // cy.setLocalStorage(
    //   'lsLocation',
    //   `{"country":"Россия","region":"Москва и Московская обл.","city":"Москва"}`,
    // );
    cy.visit(
      '/posts/16/0?sort=pu&country=%D0%A0%D0%BE%D1%81%D1%81%D0%B8%D1%8F&region=%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D0%B0%20%D0%B8%20%D0%9C%D0%BE%D1%81%D0%BA%D0%BE%D0%B2%D1%81%D0%BA%D0%B0%D1%8F%20%D0%BE%D0%B1%D0%BB.&city=%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D0%B0&minPrice=0&maxPrice=10000000&minRating=0',
    );

    cy.viewport(1280, 800);
  });

  it('can add and remove fav items to local storage, can update header data', () => {
    const firstCardId = 88;
    cy.get(
      ':nth-child(1) > .h-full > .flex-col > :nth-child(1) > .flex > span',
    ).should('have.text', firstCardId);
    const secondCardId = 49;
    cy.get(
      '#post-cards-container > :nth-child(2) > .h-full > .flex-col > :nth-child(1) > .flex > span',
    ).should('have.text', secondCardId);

    cy.get(':nth-child(1) > .h-full > .w-full.h-auto > .w-full > .shrink-0')
      .click()
      .should(() => {
        const lsFavorites: lsFavoritesType = JSON.parse(
          localStorage.getItem('lsFavorites'),
        );
        expect(
          lsFavorites.offline.data.filter((item) => item.id === firstCardId)
            .length,
        ).equal(1);
        expect(lsFavorites.offline.ids.length).equal(1);
      });

    cy.get('.justify-end > .flex.relative > .absolute').should(
      'have.text',
      '1',
    );

    cy.get(':nth-child(2) > .h-full > .w-full.h-auto > .w-full > .shrink-0')
      .click()
      .should(() => {
        const lsFavorites: lsFavoritesType = JSON.parse(
          localStorage.getItem('lsFavorites'),
        );
        expect(
          lsFavorites.offline.data.filter((item) => item.id === secondCardId)
            .length,
        ).equal(1);
        expect(lsFavorites.offline.ids.length).equal(2);
      });

    //
    cy.get('.justify-end > .flex.relative > .absolute').should(
      'have.text',
      '2',
    );

    cy.get(':nth-child(2) > .h-full > .w-full.h-auto > .w-full > .shrink-0')
      .click()
      .should(() => {
        const lsFavorites: lsFavoritesType = JSON.parse(
          localStorage.getItem('lsFavorites'),
        );
        expect(
          lsFavorites.offline.data.filter((item) => item.id === secondCardId)
            .length,
        ).equal(0);
        expect(
          lsFavorites.offline.data.filter((item) => item.id === firstCardId)
            .length,
        ).equal(1);
        expect(lsFavorites.offline.ids.length).equal(1);
      });
    cy.get('.justify-end > .flex.relative > .absolute').should(
      'have.text',
      '1',
    );
  });

  it('can add offline favorites to LS, can login and items correctly show up in loggedInFavorites', () => {
    let lsFavorites: lsFavoritesType | null = JSON.parse(
      localStorage.getItem('lsFavorites'),
    );
    expect(lsFavorites).equal(null);
    const firstCardId = 88;
    cy.get(
      ':nth-child(1) > .h-full > .flex-col > :nth-child(1) > .flex > span',
    ).should('have.text', firstCardId);
    const secondCardId = 49;
    cy.get(
      '#post-cards-container > :nth-child(2) > .h-full > .flex-col > :nth-child(1) > .flex > span',
    ).should('have.text', secondCardId);

    cy.get(':nth-child(1) > .h-full > .w-full.h-auto > .w-full > .shrink-0')
      .click()
      .should(() => {
        const lsFavorites: lsFavoritesType = JSON.parse(
          localStorage.getItem('lsFavorites'),
        );
        expect(
          lsFavorites.offline.data.filter((item) => item.id === firstCardId)
            .length,
        ).equal(1);
        expect(lsFavorites.offline.ids.length).equal(1);
      });

    cy.get('.justify-end > .flex.relative > .absolute').should(
      'have.text',
      '1',
    );

    cy.get(':nth-child(2) > .h-full > .w-full.h-auto > .w-full > .shrink-0')
      .click()
      .should(() => {
        const lsFavorites: lsFavoritesType = JSON.parse(
          localStorage.getItem('lsFavorites'),
        );
        expect(
          lsFavorites.offline.data.filter((item) => item.id === secondCardId)
            .length,
        ).equal(1);
        expect(lsFavorites.offline.ids.length).equal(2);
      });

    //
    cy.get('.justify-end > .flex.relative > .absolute').should(
      'have.text',
      '2',
    );

    // LOGGING IN
    cy.get('.min-w-fit').click();
    cy.get('#phone').click().type('9051111111');
    cy.get('.undefined > .z-10').click().type('Kkkk1111');
    cy.get('.mt-4 > :nth-child(1) > .w-full')
      .click()
      .then(() => {
        cy.intercept('http://localhost:8081/api/favorites').as('fetching');
        cy.wait('@fetching')
          .end()
          .then(() => {
            cy.wait(200).then(() => {
              lsFavorites = JSON.parse(localStorage.getItem('lsFavorites'));
              expect(lsFavorites.offline.ids.length).equal(0);
              expect(lsFavorites.offline.data.length).equal(0);
            });
          });
      });

    cy.get;

    // click first card offline

    // click second card offline
  });
});
