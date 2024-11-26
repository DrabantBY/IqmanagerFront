import { BackOficceDataCard } from '../../../../../../UI/BackOfficeDataCard/BackOficceDataCard';
import { Order } from '../../model/types/performerOrders';
import { mapOrderStatus } from '../../model/utils/mapOrderStatus';

interface Props {
  order: Order;
  // deleteEvent: (id: number) => void;
}

const PerformerOrderCard = ({ order }: Props) => {
  const orderData = [
    {
      title: 'Мероприятие',
      value: order.postName,
    },
    {
      title: 'Дата',
      value: new Date(order.dateEvent).toLocaleString(),
    },
    {
      title: 'Продолжительность',
      children: (<span className='text'>{order.duration}/час</span>),
    },
    {
      title: 'Место',
      value: order.address,
    },
    {
      title: 'Заказчик',
      children: (
        <div className="flex flex-col gap-y-1 items-center">
          <span className="text">{order.fullNameClient}</span>
          <span className="text">{order.phoneClient}</span>
        </div>
      ),
    },
    {
      title: 'Сумма',
      value: `${order.priceDelivery}${order.currency}`,
    },
    {
      title: 'Статус',
      children: <span className='text text-center'>{mapOrderStatus(order.status)}</span>
    },
  ];

  return (
    <BackOficceDataCard
      data={orderData}
    />
  );
};

export default PerformerOrderCard;
