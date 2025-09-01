FROM node:alpine AS build
WORKDIR /app

COPY package*.json ./
COPY lib/sberpay-widget-0.3.5.tgz ./lib/
RUN npm ci --legacy-peer-deps

COPY . .

# Define build arguments
ARG NEXT_PUBLIC_BASE_URL
ARG NEXT_PUBLIC_HCAPTCHA_KEY
ARG NEXT_PUBLIC_GOOGLE_MAP_ID
ARG NEXT_PUBLIC_GOOGLE_MAP_API_KEY
ARG NEXT_PUBLIC_YANDEX_MAP_API_KEY
ARG NEXT_PUBLIC_YANDEX_MAP_GEOCODE_BASE_URL

# Set environment variables
ENV NEXT_PUBLIC_BASE_URL=${NEXT_PUBLIC_BASE_URL}
ENV NEXT_PUBLIC_HCAPTCHA_KEY=${NEXT_PUBLIC_HCAPTCHA_KEY}
ENV NEXT_PUBLIC_GOOGLE_MAP_ID=${NEXT_PUBLIC_GOOGLE_MAP_ID}
ENV NEXT_PUBLIC_GOOGLE_MAP_API_KEY=${NEXT_PUBLIC_GOOGLE_MAP_API_KEY}
ENV NEXT_PUBLIC_YANDEX_MAP_API_KEY=${NEXT_PUBLIC_YANDEX_MAP_API_KEY}
ENV NEXT_PUBLIC_YANDEX_MAP_GEOCODE_BASE_URL=${NEXT_PUBLIC_YANDEX_MAP_GEOCODE_BASE_URL}


RUN npm run build

FROM node:alpine AS runner
WORKDIR /app

COPY package*.json ./

COPY --from=build /app/.next ./.next
COPY --from=build /app/public ./public
COPY --from=build /app/next.config.js ./next.config.js
COPY --from=build /app/next-sitemap.js ./next-sitemap.js
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/package.json ./package.json

EXPOSE 3000

CMD ["npm", "start"]