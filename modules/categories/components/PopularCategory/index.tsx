import type { CategoriesType } from '@categories/types';

import Link from 'next/link';
import Image from 'next/image';

import PercentSvg from 'public/assets/redesigned/categories/persent.svg';
import LikeSvg from 'public/assets/redesigned/categories/like.svg';
import StarSvg from 'public/assets/redesigned/categories/star.svg';

import placeholder from 'public/assets/redesigned/categories/placeholder.jpg';

import styles from './styles.module.scss';

type PopularCategoryPropsType = {
  category: CategoriesType.Popular;
};

export const PopularCategory = ({ category }: PopularCategoryPropsType) => {
  return (
    <li className={styles.popularItemShell}>
      <figure className={styles.popularItemFigure}>
        <Image
          className={styles.popularItemImage}
          src={placeholder}
          alt="popular category picture"
          fill={true}
          sizes="200px"
        />
      </figure>

      <div className={styles.popularItemInfo}>
        <h3 className={styles.popularItemTitle}>
          {category.categoryNames}
          <span className={styles.popularItemId}>{category.id}</span>
        </h3>

        <div className={styles.popularItemBody}>
          <span className={styles.popularItemPrice}>222 040 ₽</span>

          <span
            className={styles.popularItemTooltip}
            data-tooltip="IQM рекомендует"
          >
            <LikeSvg />
          </span>
          <span
            className={styles.popularItemTooltip}
            data-tooltip="Низкая цена"
          >
            <PercentSvg />
          </span>

          <span className={styles.popularItemRating}>
            <StarSvg fill="currentColor" />
            <StarSvg />
            <StarSvg />
            <StarSvg />
            <StarSvg />
          </span>
        </div>

        <p className={styles.popularItemText}>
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
          className={styles.popularItemLink}
          href={`/categories/${category.id}`}
        >
          подробнее
        </Link>
      </div>
    </li>
  );
};
