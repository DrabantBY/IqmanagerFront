export const formatFromToTime = (min?: number, max?: number) => {
  let from = '';
  let to = '';
  if (max) {
    // до 1 часа
    // до 2, 3, 4 часов
    const lastDigit = max % 10;
    switch (lastDigit) {
      case 1:
        to = `до ${max} часа`;
        break;
      case 2:
        to = `до ${max} часов`;
        break;

      case 3:
        to = `до ${max} часов`;
        break;

      case 4:
        to = `до ${max} часов`;
        break;

      case 5:
        to = `до ${max} часов`;
        break;

      case 6:
        to = `до ${max} часов`;
        break;

      case 7:
        to = `до ${max} часов`;
        break;

      case 8:
        to = `до ${max} часов`;
        break;

      case 9:
        to = `до ${max} часов`;
        break;

      case 0:
        to = `до ${max} часов`;
        break;

      default:
        break;
    }
  }
  if (min) {
    // от 1 часа
    // от 2, 3, 4 часов
    const lastDigit = min % 10;
    switch (lastDigit) {
      case 1:
        from = `от ${min}`;
        break;

      case 2:
        from = `от ${min} ${!max ? 'часов' : ''}`;
        break;

      case 3:
        from = `от ${min} ${!max ? 'часов' : ''}`;
        break;

      case 4:
        from = `от ${min} ${!max ? 'часов' : ''}`;
        break;

      case 5:
        from = `от ${min} ${!max ? 'часов' : ''}`;
        break;

      case 6:
        from = `от ${min} ${!max ? 'часов' : ''}`;
        break;

      case 7:
        from = `от ${min} ${!max ? 'часов' : ''}`;
        break;

      case 8:
        from = `от ${min} ${!max ? 'часов' : ''}`;
        break;

      case 9:
        from = `от ${min} ${!max ? 'часов' : ''}`;
        break;

      case 0:
        from = `от ${min} ${!max ? 'часов' : ''}`;
        break;

      default:
        break;
    }
  }

  return from + ' ' + to;
};
