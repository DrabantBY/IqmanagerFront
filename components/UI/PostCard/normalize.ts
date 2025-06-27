import { CardContentDataInterface } from "./components/CardContent";

export const normalize = (
  post: CardContentDataInterface,
): CardContentDataInterface => ({
  id:        post.id,
  name:      post.name,
  title:     post.title,
  address:   post.address,
  price:     post.price,
  currency:  post.currency,
  stars:     post.stars,
  like:      post.like,
  star:      post.star,
  lowPrice:  post.lowPrice,
  zipImage:  post.zipImage,
  paymentType: post.paymentType,
});
