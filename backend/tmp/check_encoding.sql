select pg_encoding_to_char(encoding) as enc, datname from pg_database where datname = current_database();
