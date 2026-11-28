-- Base que ya está en uso. No vuelve a ejecutar schema.sql.
-- Amplía la placa para formatos de Costa Rica (prefijo, espacio y hasta 8 dígitos).
ALTER TABLE vehiculos MODIFY placa VARCHAR(20) NOT NULL;
