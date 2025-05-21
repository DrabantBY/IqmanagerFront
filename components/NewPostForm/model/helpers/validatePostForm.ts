import { Errors, PostSchema } from "../types/post";


export function validatePostForm(fields: PostSchema): Errors {
  const errors: Errors = {};

  if (!fields.template) {
    errors.template = 'Поле обязательно';
  }

  if (!fields.subcategory || fields.subcategory.length === 0) {
    errors.subcategory = 'Необходимо выбрать хотя бы одну подкатегорию';
  }

  if (!fields.postType) {
    errors.postType = 'Поле обязательно';
  }

  if (!fields.country) {
    errors.country = 'Поле обязательно';
  }

  if (!fields.region) {
    errors.region = 'Поле обязательно';
  }

  if (!fields.city) {
    errors.city = 'Поле обязательно';
  }

  if (!fields.address || fields.address.trim() === '') {
    errors.address = 'Поле обязательно';
  }

  if (!fields.name || fields.name.trim() === '') {
    errors.name = 'Поле обязательно';
  }

  if (!fields.title || fields.title.trim() === '') {
    errors.title = 'Поле обязательно';
  }

  if (!fields.price || isNaN(fields.price) || fields.price <= 0) {
    errors.price = 'Введите корректную цену';
  }

  if (
    ['FIXED', 'FIXED_AND_PER_KILOMETER', 'FIXED_PLUS_FIXED', 'FREE_LIMITED_FIXED'].includes(fields.deliveryType ?? '') &&
    fields.postType !== 'RENT' &&
    (fields.priceForDeliveryFix === undefined || fields.priceForDeliveryFix === null)
  ) {
    errors.priceForDeliveryFix = 'Укажите фиксированную цену доставки';
  }

  if (
    ['FIXED_AND_PER_KILOMETER', 'FREE_LIMITED_KILOMETER', 'PER_KILOMETER'].includes(fields.deliveryType ?? '') &&
    fields.postType !== 'RENT' &&
    (fields.priceForDeliveryKm === undefined || fields.priceForDeliveryKm === null)
  ) {
    errors.priceForDeliveryKm = 'Укажите цену за километр';
  }

  return errors;
}
