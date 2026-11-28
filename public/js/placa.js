// Misma regla que formatearPlaca en src/utils/placa.js. Sin atributo pattern, para que
// Chrome no muestre "localhost no permite ese formato".
const MENSAJE_PLACA = 'La placa solo puede tener letras, números, espacios o guiones';

function formatearPlacaInput(value) {
    if (value == null) return null;
    const placa = String(value).trim().toUpperCase().replace(/\s+/g, ' ');
    if (!placa || placa.length > 20) return null;
    if (!/^[A-Z0-9]+(?:[ -][A-Z0-9]+)*$/.test(placa)) return null;
    return placa;
}

function validarPlacaInput(value) {
    const raw = value == null ? '' : String(value).trim();
    if (!raw) return { ok: false, message: 'La placa es obligatoria' };
    const placa = formatearPlacaInput(raw);
    if (!placa) return { ok: false, message: MENSAJE_PLACA };
    return { ok: true, placa };
}
