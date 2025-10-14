FROM php:8.2-apache

# Instalar extensões e dependências
RUN docker-php-ext-install pdo pdo_mysql
RUN apt-get update && apt-get install -y \
    git curl libpng-dev libonig-dev libxml2-dev zip unzip \
    && apt-get clean

# Habilitar mod_rewrite
RUN a2enmod rewrite

# Corrigir DocumentRoot para Laravel
RUN sed -i 's|DocumentRoot /var/www/html|DocumentRoot /var/www/html/public|' /etc/apache2/sites-available/000-default.conf

# Configurar permissões do .htaccess
RUN echo '<Directory /var/www/html/public>' > /etc/apache2/conf-available/laravel.conf
RUN echo '    Options Indexes FollowSymLinks' >> /etc/apache2/conf-available/laravel.conf
RUN echo '    AllowOverride All' >> /etc/apache2/conf-available/laravel.conf
RUN echo '    Require all granted' >> /etc/apache2/conf-available/laravel.conf
RUN echo '</Directory>' >> /etc/apache2/conf-available/laravel.conf
RUN a2enconf laravel

# Instalar Composer
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

# Copiar código
COPY . /var/www/html

WORKDIR /var/www/html

# Configurar permissões (importante para Laravel)
RUN chown -R www-data:www-data /var/www/html/storage
RUN chmod -R 775 /var/www/html/storage
RUN chmod -R 775 /var/www/html/bootstrap/cache

# Instalar dependências
RUN composer install --no-dev --optimize-autoloader

# Gerar key se não existir
RUN if [ ! -f .env ]; then cp .env.example .env && php artisan key:generate; fi

EXPOSE 80

# Comando para iniciar (migrate + seed)
CMD sh -c "php artisan migrate --force && php artisan db:seed --force && apache2-foreground"