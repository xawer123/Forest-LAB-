// Nur öffentliche Konfiguration! NIEMALS secret / service_role / Datenbankpasswort.
window.FL_CONFIG = Object.freeze({
  cloudEnabled: false, // erst nach Einrichtung und Freigabe auf true setzen
  supabaseUrl: '', // https://DEIN-PROJEKT.supabase.co
  publishableKey: '' // sb_publishable_...
});
