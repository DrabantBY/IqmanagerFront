import type { CommonType } from '@common/types';

import Link from 'next/link';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';

import { SWIPER_SPEED, SWIPER_DELAY } from '@common/const';
import { Picture } from '@common/ui';

import 'swiper/css';

import styles from './styles.module.scss';

type ProposalListProps = {
  proposals: CommonType.Proposal[];
};

export const ProposalList = ({ proposals }: ProposalListProps) => {
  return (
    <section>
      <div className="__container">
        <h2 className="pageTitle">Рекомендации к вашим покупкам</h2>

        <Swiper
          modules={[Autoplay]}
          spaceBetween={12}
          speed={SWIPER_SPEED}
          autoplay={{
            delay: SWIPER_DELAY,
          }}
          autoHeight
          breakpoints={{
            414: {
              slidesPerView: 2,
            },

            576: {
              slidesPerView: 3,
            },

            992: {
              slidesPerView: 4,
            },

            1240: {
              slidesPerView: 5,
            },

            1440: { slidesPerView: 6 },
          }}
        >
          {proposals.map(({ id, name, price, title, mainImage }) => (
            <SwiperSlide key={id}>
              <div className={styles.proposalLink}>
                <Picture
                  classFigure={styles.proposalFigure}
                  classImage={styles.proposalImage}
                  src={mainImage}
                  alt="proposal picture"
                />
                <span className={styles.proposalTitle}>{name}</span>
                <hr />

                <span className={styles.proposalText}>{title}</span>
                <span className={styles.proposalPrice}>{price}</span>
                <Link
                  className={styles.proposalAction}
                  href={{
                    pathname: `/post/${id}`,
                    query: { categoryId: 1665 },
                  }}
                >
                  Подробнee
                </Link>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};
