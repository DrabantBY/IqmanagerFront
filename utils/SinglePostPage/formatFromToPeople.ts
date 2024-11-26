export const formatFromToPeople = (min?: number, max?: number) => {
  let from = "";
  let to = "";
  if (max) {
    // до 1 человека
    // до 2, 3, 4 человек
    let lastDigit = max % 10;
    switch (lastDigit) {
      case 1:
        to = `до ${max} человека`;
      case 2:
        to = `до ${max} человек`;
      case 3:
        to = `до ${max} человек`;
      case 4:
        to = `до ${max} человек`;
      case 5:
        to = `до ${max} человек`;
      case 6:
        to = `до ${max} человек`;
      case 7:
        to = `до ${max} человек`;
      case 8:
        to = `до ${max} человек`;
      case 9:
        to = `до ${max} человек`;
      case 0:
        to = `до ${max} человек`;
      default:
        break;
    }
  }
  if (min) {
    // от 1 человека
    // от 2, 3, 4 человек
    let lastDigit = min % 10;
    switch (lastDigit) {
      case 1:
        from = `от ${min}}`;
      case 2:
        from = `от ${min} ${!max ? "человек" : ""}`;
      case 3:
        from = `от ${min} ${!max ? "человек" : ""}`;
      case 4:
        from = `от ${min} ${!max ? "человек" : ""}`;
      case 5:
        from = `от ${min} ${!max ? "человек" : ""}`;
      case 6:
        from = `от ${min} ${!max ? "человек" : ""}`;
      case 7:
        from = `от ${min} ${!max ? "человек" : ""}`;
      case 8:
        from = `от ${min} ${!max ? "человек" : ""}`;
      case 9:
        from = `от ${min} ${!max ? "человек" : ""}`;
      case 0:
        from = `от ${min} ${!max ? "человек" : ""}`;
      default:
        break;
    }
  }

  return from + " " + to;
};
