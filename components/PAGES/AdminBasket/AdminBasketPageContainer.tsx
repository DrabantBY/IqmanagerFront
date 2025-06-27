import { useState } from 'react';
import clsx from 'clsx';
import PageHeader from 'components/UI/PageHeader';
import { LoaderSmall } from 'components/UI/Loaders/LoaderSmall';
import OrdersSection from './OrdersSection';
import TabsContainer, { Panel } from 'components/UI/TabsContainer/TabsContainer';
import {
  useGetBasketQuery,
  useGetUsersWithAdminOrdersQuery,
} from 'store/api/adminBasketApi';
import { TAB_FILTERS } from './consts/order-status';
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Box,
  CircularProgress,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

export default function AdminBasketPageContainer() {
  const { data: users = [], isLoading } = useGetUsersWithAdminOrdersQuery();
  const [expandedUserId, setExpandedUserId] = useState<number | false>(false);

  const handleToggle = (userId: number) => {
    setExpandedUserId(prev => (prev === userId ? false : userId));
  };

  return (
    <Box className="p-4 mb-20">
      <PageHeader title="Корзины заказчиков" />
      {isLoading ? (
        <Box display="flex" justifyContent="center" mt={4}>
          <CircularProgress />
        </Box>
      ) : users.length === 0 ? (
        <Typography mt={4} textAlign="center" color="textSecondary">
          Нет заказчиков с корзинами
        </Typography>
      ) : (
        users.map(user => (
          <Accordion
            key={user.id}
            expanded={expandedUserId === user.id}
            onChange={() => handleToggle(user.id)}
            TransitionProps={{ unmountOnExit: true }}
            sx={{
              '&:hover': {
                backgroundColor: 'transparent',
              },
            }}
          >
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Box display="flex" flexDirection="column">
                <Typography variant="subtitle1">
                  {user.name} {user.lastName}
                </Typography>
              </Box>
            </AccordionSummary>

            <AccordionDetails>
              {/* <OrdersSection userId={user.id} statuses={TAB_FILTERS.ALL} /> */}
                <TabsContainer
                  panels={[
                    {
                      title: 'Все',
                      component: <OrdersSection userId={user.id} statuses={TAB_FILTERS.ALL} />,
                      query: 'ALL',
                    },
                    {
                      title: 'Актуальные',
                      component: <OrdersSection userId={user.id} statuses={TAB_FILTERS.RECENT} />,
                      query: 'RECENT',
                    },
                    {
                      title: 'Исполненные',
                      component: <OrdersSection userId={user.id} statuses={TAB_FILTERS.EXECUTED} />,
                      query: 'EXECUTED',
                    },
                    {
                      title: 'Отменённые',
                      component: <OrdersSection userId={user.id} statuses={TAB_FILTERS.CANCELED} />,
                      query: 'CANCELED',
                    },
                    {
                      title: 'Возвраты',
                      component: <OrdersSection userId={user.id} statuses={TAB_FILTERS.REFUND} />,
                      query: 'REFUND',
                    },
                    {
                      title: 'Оплаченные',
                      component: <OrdersSection userId={user.id} statuses={TAB_FILTERS.PAID} />,
                      query: 'PAID',
                    },
                  ]}
                />
            </AccordionDetails>
          </Accordion>
        ))
      )}
    </Box>
  );
}