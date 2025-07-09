import Image from 'next/image';
import Link from 'next/link';

import type { CategoryFromApi } from 'store/api/landingApi';

import PercentSvg from 'public/assets/redesigned/categories/persent.svg';
import LikeSvg from 'public/assets/redesigned/categories/like.svg';
import StarSvg from 'public/assets/redesigned/categories/star.svg';

import placeholder from 'public/assets/redesigned/categories/placeholder.jpg';
import styles from './styles.module.scss';

interface CategoryItemProps {
  category: CategoryFromApi;
}

export const PopularCategoryItem = ({ category }: CategoryItemProps) => {
  console.log(category);

  return (
    <li className={styles.categoryItemShell}>
      <figure className={styles.categoryItemFigure}>
        <Image
          className={styles.categoryItemImage}
          src={placeholder}
          alt="popular category picture"
          fill={true}
          sizes="200px"
        />
      </figure>

      <div className={styles.categoryItemInfo}>
        <h3 className={styles.categoryItemTitle}>
          {category.categoryNames}
          <span className={styles.categoryItemId}>{category.id}</span>
        </h3>

        <div className={styles.categoryItemBody}>
          <span className={styles.categoryItemPrice}>222 040 ₽</span>

          <span
            className={styles.categoryItemTooltip}
            data-tooltip="IQM рекомендует"
          >
            <LikeSvg />
          </span>
          <span
            className={styles.categoryItemTooltip}
            data-tooltip="Низкая цена"
          >
            <PercentSvg />
          </span>

          <span className={styles.categoryItemRating}>
            <StarSvg fill="currentColor" />
            <StarSvg fill="currentColor" />
            <StarSvg fill="currentColor" />
            <StarSvg fill="currentColor" />
            <StarSvg />
          </span>
        </div>

        <p className={styles.categoryItemText}>
          Специальное предложение! Свадьба "под ключ"! В стоимость входит: -
          Банкет в лофте ART CLUB ЛОФТ “Беговая” площадью 900м2 на 50 человек
          (салаты, холодные закуски, горячее, фруктовые и мясные нарезки,
          напитки); - Выездная регистрация; - Оформление подиума молодоженов
          живыми цветами; - Декор живыми цветами столов гостей (10шт); - Букет
          невесты и бутоньерка для жениха; - Печатная фотозона с вашими именами
          и датой вашей свадьбы; - 20 гелиевых шаров; - Фотограф на 3 часа; -
          Видеограф на 3 часа; - Фотостудия для молодожен на 2 часа; - Ведущий
          со сценарной программой; - DJ с аппаратурой; - 3 номера шоу-программы;
          - Кавер-группа. - Организация и поддержка; - Координация в день
          мероприятия.
        </p>

        <Link
          className={styles.categoryItemLink}
          href={`/categories/${category.id}`}
        >
          подробнее
        </Link>
      </div>
    </li>
  );
};
