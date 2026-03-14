FROM php:8.1-apache

RUN docker-php-ext-install mysqli

RUN echo "LimitRequestFieldSize 131072\nLimitRequestLine 131072" >> /etc/apache2/apache2.conf

COPY index.php /var/www/html/index.php

EXPOSE 80
