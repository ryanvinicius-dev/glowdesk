import React, { useState, useEffect, useMemo } from 'react';
import {
  Calendar,
  Clock,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Lock,
  LogOut,
  MessageCircle,
  AlertTriangle,
  Globe,
  Euro,
  User,
  Phone,
  FileText,
  Loader2,
  RefreshCw,
  SlidersHorizontal,
  Save,
  Plus,
  X,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Scissors,
  Image as ImageIcon,
  MapPin,
  ExternalLink
} from 'lucide-react';
import { supabase } from './supabaseClient';

const TRANSLATIONS = {
  en: {
    brandSubtitle: 'European Beauty & Lash Studio Management',
    clientTab: 'Book Appointment',
    adminTab: 'Studio Dashboard',
    defaultStudioName: 'GlowDesk Studio',
    heroTitle: 'Book Your Session',
    heroDesc:
      'Select your treatment, pick a green open day on the calendar, choose a time, and complete your GDPR form.',
    openInMaps: 'Open Map',
    whatsappBtnLabel: 'WhatsApp',
    instagramBtnLabel: 'Instagram',
    facebookBtnLabel: 'Facebook',
    selectService: '1. Select Treatment',
    noServicesConfigured: 'No treatments configured yet. Add treatments in the Studio Dashboard.',
    selectDateTime: '2. Calendar & Available Time',
    legendOpen: 'Open',
    legendSoldOut: 'Sold Out',
    legendClosed: 'Closed',
    soldOutBadge: 'Sold Out',
    pickOpenDayHint: 'Click a green day on the calendar to see available time slots.',
    dayClosed: 'Studio is closed on this selected date.',
    daySoldOut: 'All time slots for this day are booked (Sold Out).',
    noSlotsForDay: 'No open slots configured for this day.',
    yourDetails: '3. Client Details & GDPR Health Form',
    fullName: 'Full Name',
    phone: 'WhatsApp / Phone (with country code)',
    allergiesLabel: 'Allergies, eye sensitivity, or medical notes (Anamnesis)',
    allergiesPlaceholder: 'e.g., Latex allergy, sensitive eyes, pregnancy, or "None"',
    gdprText:
      'I consent to the processing of my personal and health data (Anamnesis) strictly for appointment and safety purposes in compliance with EU GDPR (Regulation 2016/679).',
    confirmBooking: 'Confirm Booking',
    submitting: 'Saving to cloud...',
    slotTakenError: 'This date and time slot was just booked. Please select another time.',
    bookingSuccessTitle: 'Appointment Confirmed!',
    bookingSuccessDesc:
      'Your booking and GDPR health record have been securely encrypted and saved.',
    bookAnother: 'Book Another Appointment',
    adminLoginTitle: 'Studio Owner Access',
    adminLoginDesc:
      'Sign in with your Supabase credentials to access encrypted client records.',
    email: 'Studio Email',
    password: 'Password',
    signIn: 'Sign In to Dashboard',
    signingIn: 'Authenticating...',
    logout: 'Sign Out',
    totalRevenue: 'Projected Revenue',
    totalBookings: 'Total Bookings',
    gdprCompliance: 'GDPR Status',
    gdprActive: '100% Encrypted',
    profileTitle: 'Studio Name, Location & Social Links',
    profileDesc:
      'Set your studio name, address or map link, WhatsApp contact, and Instagram or Facebook profile links.',
    studioNameLabel: 'Studio Name',
    studioNamePlaceholder: 'e.g., Bella Lash & Beauty Studio',
    locationTextLabel: 'Studio Address / City',
    locationTextPlaceholder: 'e.g., Via Roma 12, Belvedere Marittimo',
    mapsUrlLabel: 'Google Maps Link (Optional)',
    mapsUrlPlaceholder: 'https://maps.google.com/...',
    whatsappUrlLabel: 'WhatsApp Number or Link',
    whatsappUrlPlaceholder: '+39 333 1234567 or https://wa.me/...',
    instagramUrlLabel: 'Instagram Link',
    instagramUrlPlaceholder: 'https://instagram.com/yourstudio',
    facebookUrlLabel: 'Facebook Link',
    facebookUrlPlaceholder: 'https://facebook.com/yourstudio',
    saveProfileBtn: 'Save Studio Info',
    savingProfile: 'Saving...',
    profileSaved: 'Studio info updated!',
    servicesManagerTitle: 'Studio Procedures & Treatments',
    servicesManagerDesc:
      'Create treatments with name, price, description, and an optional photo URL.',
    serviceNameLabel: 'Treatment Name',
    serviceNamePlaceholder: 'e.g., Russian Volume Lashes',
    servicePriceLabel: 'Price (€)',
    serviceDurationLabel: 'Duration',
    servicePhotoLabel: 'Photo URL (Optional)',
    servicePhotoPlaceholder: 'https://... (leave empty if no photo)',
    serviceDescLabel: 'Description',
    serviceDescPlaceholder: 'Describe what is included, session length, care tips...',
    addServiceBtn: 'Add Treatment',
    addingService: 'Adding...',
    serviceFormError: 'Please enter a valid treatment name and price.',
    serviceAddedFeedback: 'Treatment added!',
    noServicesInAdmin: 'No treatments created yet.',
    optionalBadge: 'Optional',
    availabilityTitle: 'Calendar Working Days & Custom Hours',
    availabilityDesc:
      'Click calendar days to toggle green (open) days, then save. Also manage your free time slots.',
    calendarMonthLabel: 'Select Working Days on Calendar',
    openSlots: 'Custom Time Slots',
    addSlotBtn: 'Add Slot',
    invalidSlotError: 'Enter a valid time in HH:MM format (e.g., 10:30).',
    duplicateSlotError: 'This time slot is already in your list.',
    saveAvailability: 'Save Schedule',
    savingAvailability: 'Saving...',
    availabilitySaved: 'Schedule updated!',
    upcomingAppointments: 'Client Appointments & Anamnesis',
    noBookings: 'No appointments booked yet. Share your public link to receive bookings!',
    whatsappReminder: 'Send Reminder',
    cancelBooking: 'Cancel',
    cancellingBooking: 'Cancelling...',
    allergyAlert: 'Health / Allergy Note:',
    noAllergies: 'No allergies reported',
    refresh: 'Refresh',
    daysShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    whatsappMsg: (studio, name, service, date, time) =>
      `Hello ${name}! ✨ Confirming your ${service} appointment at ${studio} on ${date} at ${time}. Reply YES to confirm!`
  },
  it: {
    brandSubtitle: 'Gestione Europea per Studi Estetici e Lash',
    clientTab: 'Prenota Ora',
    adminTab: 'Area Studio',
    defaultStudioName: 'GlowDesk Studio',
    heroTitle: 'Prenota il Tuo Trattamento',
    heroDesc:
      'Scegli il servizio, tocca un giorno verde sul calendario, seleziona l’orario e compila la scheda GDPR.',
    openInMaps: 'Apri Mappa',
    whatsappBtnLabel: 'WhatsApp',
    instagramBtnLabel: 'Instagram',
    facebookBtnLabel: 'Facebook',
    selectService: '1. Scegli il Trattamento',
    noServicesConfigured: 'Nessun trattamento configurato. Aggiungili nell’Area Studio.',
    selectDateTime: '2. Calendario e Orario Disponibile',
    legendOpen: 'Aperto',
    legendSoldOut: 'Esaurito',
    legendClosed: 'Chiuso',
    soldOutBadge: 'Esaurito',
    pickOpenDayHint: 'Seleziona un giorno verde sul calendario per vedere gli orari liberi.',
    dayClosed: 'Lo studio è chiuso in questa data.',
    daySoldOut: 'Tutti gli orari di questo giorno sono occupati (Esaurito).',
    noSlotsForDay: 'Nessun orario disponibile configurato per questo giorno.',
    yourDetails: '3. Dati Cliente e Scheda Anamnesi GDPR',
    fullName: 'Nome e Cognome',
    phone: 'WhatsApp / Telefono (con prefisso)',
    allergiesLabel: 'Allergie, sensibilità oculare o note mediche (Anamnesi)',
    allergiesPlaceholder: 'Es: Allergia al lattice, occhi sensibili, gravidanza o "Nessuna"',
    gdprText:
      'Acconsento al trattamento dei miei dati personali e sanitari (Anamnesi) esclusivamente per finalità di prenotazione e sicurezza ai sensi del GDPR UE (Regolamento 2016/679).',
    confirmBooking: 'Conferma Prenotazione',
    submitting: 'Salvataggio nel cloud...',
    slotTakenError: 'Questo orario è appena stato prenotato. Scegli un altro slot.',
    bookingSuccessTitle: 'Prenotazione Confermata!',
    bookingSuccessDesc:
      'La tua prenotazione e la scheda GDPR sono state salvate in sicurezza.',
    bookAnother: 'Nuova Prenotazione',
    adminLoginTitle: 'Accesso Titolare Studio',
    adminLoginDesc:
      'Accedi con le tue credenziali per visualizzare le schede clienti protette.',
    email: 'Email dello Studio',
    password: 'Password',
    signIn: 'Accedi alla Dashboard',
    signingIn: 'Accesso in corso...',
    logout: 'Esci',
    totalRevenue: 'Incasso Previsto',
    totalBookings: 'Prenotazioni Totali',
    gdprCompliance: 'Conformità GDPR',
    gdprActive: '100% Protetto',
    profileTitle: 'Nome Studio, Posizione e Social',
    profileDesc:
      'Imposta il nome dello studio, indirizzo o link mappa, contatto WhatsApp e link di Instagram o Facebook.',
    studioNameLabel: 'Nome dello Studio',
    studioNamePlaceholder: 'Es: Studio Estetica & Lash Giulia',
    locationTextLabel: 'Indirizzo / Città dello Studio',
    locationTextPlaceholder: 'Es: Via Roma 12, Belvedere Marittimo',
    mapsUrlLabel: 'Link Google Maps (Opzionale)',
    mapsUrlPlaceholder: 'https://maps.google.com/...',
    whatsappUrlLabel: 'Numero o Link WhatsApp',
    whatsappUrlPlaceholder: '+39 333 1234567 oppure https://wa.me/...',
    instagramUrlLabel: 'Link Instagram',
    instagramUrlPlaceholder: 'https://instagram.com/tuostudio',
    facebookUrlLabel: 'Link Facebook',
    facebookUrlPlaceholder: 'https://facebook.com/tuostudio',
    saveProfileBtn: 'Salva Info Studio',
    savingProfile: 'Salvataggio...',
    profileSaved: 'Informazioni dello studio salvate!',
    servicesManagerTitle: 'Trattamenti e Servizi dello Studio',
    servicesManagerDesc:
      'Crea i trattamenti con nome, prezzo, descrizione e foto opzionale.',
    serviceNameLabel: 'Nome Trattamento',
    serviceNamePlaceholder: 'Es: Volume Russo Ciglia',
    servicePriceLabel: 'Prezzo (€)',
    serviceDurationLabel: 'Durata',
    servicePhotoLabel: 'URL Foto (Opzionale)',
    servicePhotoPlaceholder: 'https://... (lascia vuoto se senza foto)',
    serviceDescLabel: 'Descrizione',
    serviceDescPlaceholder: 'Descrivi il trattamento, la durata o consigli utili...',
    addServiceBtn: 'Aggiungi Trattamento',
    addingService: 'Aggiunta...',
    serviceFormError: 'Inserisci un nome e un prezzo valido per il trattamento.',
    serviceAddedFeedback: 'Trattamento aggiunto!',
    noServicesInAdmin: 'Nessun trattamento creato finora.',
    optionalBadge: 'Opzionale',
    availabilityTitle: 'Calendario Giorni Aperti e Orari Personalizzati',
    availabilityDesc:
      'Tocca i giorni sul calendario per attivarli in verde e salva. Gestisci anche gli orari liberi.',
    calendarMonthLabel: 'Seleziona i Giorni sul Calendario',
    openSlots: 'Orari Liberi',
    addSlotBtn: 'Aggiungi Orario',
    invalidSlotError: 'Inserisci un orario valido nel formato HH:MM (es. 10:30).',
    duplicateSlotError: 'Questo orario è già presente nell’elenco.',
    saveAvailability: 'Salva Orari',
    savingAvailability: 'Salvataggio...',
    availabilitySaved: 'Disponibilità aggiornata!',
    upcomingAppointments: 'Appuntamenti e Schede Anamnesi',
    noBookings: 'Nessuna prenotazione trovata. Condividi il tuo link pubblico per iniziare!',
    whatsappReminder: 'Invia Promemoria',
    cancelBooking: 'Annulla',
    cancellingBooking: 'Annullamento...',
    allergyAlert: 'Nota Medica / Allergia:',
    noAllergies: 'Nessuna allergia segnalata',
    refresh: 'Aggiorna',
    daysShort: ['Dom', 'Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab'],
    whatsappMsg: (studio, name, service, date, time) =>
      `Ciao ${name}! ✨ Ti ricordiamo il tuo appuntamento per ${service} presso ${studio} il ${date} alle ${time}. Rispondi SÌ per confermare!`
  },
  pt: {
    brandSubtitle: 'Gestão Europeia para Estúdios de Beleza & Lash',
    clientTab: 'Agendar Horário',
    adminTab: 'Painel do Estúdio',
    defaultStudioName: 'GlowDesk Studio',
    heroTitle: 'Agende Sua Sessão',
    heroDesc:
      'Escolha o procedimento, toque em um dia verde no calendário, escolha o horário e preencha a ficha GDPR.',
    openInMaps: 'Ver no Mapa',
    whatsappBtnLabel: 'WhatsApp',
    instagramBtnLabel: 'Instagram',
    facebookBtnLabel: 'Facebook',
    selectService: '1. Escolha o Procedimento',
    noServicesConfigured: 'Nenhum procedimento cadastrado ainda. Cadastre no Painel do Estúdio.',
    selectDateTime: '2. Calendário e Horário Disponível',
    legendOpen: 'Aberto',
    legendSoldOut: 'Esgotado',
    legendClosed: 'Fechado',
    soldOutBadge: 'Esgotado',
    pickOpenDayHint: 'Toque em um dia verde no calendário para ver os horários disponíveis.',
    dayClosed: 'O estúdio não abre neste dia.',
    daySoldOut: 'Todos os horários desse dia já foram preenchidos (Esgotado).',
    noSlotsForDay: 'Nenhum horário livre configurado para este dia.',
    yourDetails: '3. Seus Dados e Ficha GDPR',
    fullName: 'Nome Completo',
    phone: 'WhatsApp / Telefone (com código do país)',
    allergiesLabel: 'Alergias, sensibilidade ocular ou observações médicas (Anamnese)',
    allergiesPlaceholder: 'Ex: Alergia a látex, olhos sensíveis, gestante ou "Nenhuma"',
    gdprText:
      'Autorizo o tratamento dos meus dados pessoais e de saúde (Anamnese) estritamente para fins de agendamento e segurança, em conformidade com o GDPR Europeu (Regulamento 2016/679).',
    confirmBooking: 'Confirmar Agendamento',
    submitting: 'Salvando na nuvem...',
    slotTakenError: 'Esse dia e horário já foram reservados. Escolha outro horário disponível.',
    bookingSuccessTitle: 'Agendamento Confirmado!',
    bookingSuccessDesc:
      'Seu horário e ficha de saúde GDPR foram criptografados e salvos com sucesso.',
    bookAnother: 'Fazer Novo Agendamento',
    adminLoginTitle: 'Acesso da Profissional',
    adminLoginDesc:
      'Entre com seu e-mail e senha cadastrados para acessar os dados protegidos.',
    email: 'E-mail do Estúdio',
    password: 'Senha',
    signIn: 'Entrar no Painel',
    signingIn: 'Autenticando...',
    logout: 'Sair',
    totalRevenue: 'Faturamento Previsto',
    totalBookings: 'Total de Agendamentos',
    gdprCompliance: 'Status GDPR',
    gdprActive: '100% Protegido',
    profileTitle: 'Nome do Estúdio, Localização & Redes Sociais',
    profileDesc:
      'Defina o nome do estúdio, endereço ou link do mapa, WhatsApp de contato e links do Instagram ou Facebook.',
    studioNameLabel: 'Nome do Estúdio',
    studioNamePlaceholder: 'Ex: Studio Lash & Beleza',
    locationTextLabel: 'Endereço / Cidade do Estúdio',
    locationTextPlaceholder: 'Ex: Via Roma 12, Belvedere Marittimo',
    mapsUrlLabel: 'Link do Mapa (Opcional)',
    mapsUrlPlaceholder: 'https://maps.google.com/...',
    whatsappUrlLabel: 'Número ou Link do WhatsApp',
    whatsappUrlPlaceholder: '+39 333 1234567 ou https://wa.me/...',
    instagramUrlLabel: 'Link do Instagram',
    instagramUrlPlaceholder: 'https://instagram.com/seustudio',
    facebookUrlLabel: 'Link do Facebook',
    facebookUrlPlaceholder: 'https://facebook.com/seustudio',
    saveProfileBtn: 'Salvar Dados do Estúdio',
    savingProfile: 'Salvando...',
    profileSaved: 'Dados do estúdio salvos!',
    servicesManagerTitle: 'Procedimentos do Estúdio',
    servicesManagerDesc:
      'Crie os procedimentos com nome, valor, descrição e foto opcional.',
    serviceNameLabel: 'Nome do Procedimento',
    serviceNamePlaceholder: 'Ex: Volume Brasileiro Cílios',
    servicePriceLabel: 'Valor (€)',
    serviceDurationLabel: 'Duração',
    servicePhotoLabel: 'Link da Foto (Opcional)',
    servicePhotoPlaceholder: 'https://... (deixe vazio se não quiser foto)',
    serviceDescLabel: 'Descrição',
    serviceDescPlaceholder: 'Descreva o procedimento, detalhes ou cuidados...',
    addServiceBtn: 'Adicionar Procedimento',
    addingService: 'Adicionando...',
    serviceFormError: 'Preencha o nome e um valor válido para o procedimento.',
    serviceAddedFeedback: 'Procedimento adicionado!',
    noServicesInAdmin: 'Nenhum procedimento cadastrado ainda.',
    optionalBadge: 'Opcional',
    availabilityTitle: 'Calendário de Dias Abertos e Horários Livres',
    availabilityDesc:
      'Clique nos dias do calendário para deixar em verde e clique em salvar. Configure também os horários.',
    calendarMonthLabel: 'Clique nos Dias do Calendário',
    openSlots: 'Horários Livres',
    addSlotBtn: 'Adicionar Horário',
    invalidSlotError: 'Digite um horário válido no formato HH:MM (ex: 10:30).',
    duplicateSlotError: 'Esse horário já está na lista.',
    saveAvailability: 'Salvar Disponibilidade',
    savingAvailability: 'Salvando...',
    availabilitySaved: 'Disponibilidade salva!',
    upcomingAppointments: 'Agenda & Fichas de Anamnese',
    noBookings: 'Nenhum agendamento encontrado ainda. Compartilhe seu link público!',
    whatsappReminder: 'Lembrete WhatsApp',
    cancelBooking: 'Cancelar',
    cancellingBooking: 'Cancelando...',
    allergyAlert: 'Alerta de Saúde / Alergia:',
    noAllergies: 'Nenhuma alergia relatada',
    refresh: 'Atualizar',
    daysShort: ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'],
    whatsappMsg: (studio, name, service, date, time) =>
      `Olá ${name}! ✨ Confirmando seu horário de ${service} no ${studio} dia ${date} às ${time}. Responda SIM para confirmar!`
  }
};

const DEFAULT_TIME_SLOTS = ['09:30', '11:30', '14:00', '16:00', '18:00'];

function isValidTimeSlot(value) {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(value);
}

function toDateKey(year, monthIndex, day) {
  const m = String(monthIndex + 1).padStart(2, '0');
  const d = String(day).padStart(2, '0');
  return `${year}-${m}-${d}`;
}

function buildMonthCells(year, monthIndex) {
  const firstWeekday = new Date(year, monthIndex, 1).getDay();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const cells = [];

  for (let i = 0; i < firstWeekday; i++) {
    cells.push(null);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    cells.push({
      day,
      dateKey: toDateKey(year, monthIndex, day)
    });
  }
  return cells;
}

function normalizeWhatsAppHref(rawValue) {
  const trimmed = (rawValue || '').trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed;
  }
  const digits = trimmed.replace(/\D/g, '');
  return digits ? `https://wa.me/${digits}` : '';
}

function normalizeSocialHref(rawValue) {
  const trimmed = (rawValue || '').trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

export default function App() {
  const [lang, setLang] = useState('en');
  const [view, setView] = useState('client'); // 'client' | 'admin'
  const t = TRANSLATIONS[lang];

  const now = useMemo(() => new Date(), []);
  const [calYear, setCalYear] = useState(now.getFullYear());
  const [calMonth, setCalMonth] = useState(now.getMonth());

  // Studio Profile State (Name + Location + WhatsApp + Instagram + Facebook)
  const [studioName, setStudioName] = useState('');
  const [locationText, setLocationText] = useState('');
  const [mapsUrl, setMapsUrl] = useState('');
  const [whatsappUrl, setWhatsappUrl] = useState('');
  const [instagramUrl, setInstagramUrl] = useState('');
  const [facebookUrl, setFacebookUrl] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileFeedback, setProfileFeedback] = useState('');

  // Services State (from Supabase)
  const [services, setServices] = useState([]);
  const [selectedServiceId, setSelectedServiceId] = useState('');
  const [serviceNameInput, setServiceNameInput] = useState('');
  const [servicePriceInput, setServicePriceInput] = useState('');
  const [serviceDurationInput, setServiceDurationInput] = useState('60 min');
  const [servicePhotoInput, setServicePhotoInput] = useState('');
  const [serviceDescInput, setServiceDescInput] = useState('');
  const [addingService, setAddingService] = useState(false);
  const [serviceError, setServiceError] = useState('');
  const [serviceFeedback, setServiceFeedback] = useState('');

  // Studio Availability State
  const [openDates, setOpenDates] = useState([]);
  const [availableSlots, setAvailableSlots] = useState(DEFAULT_TIME_SLOTS);
  const [newSlotInput, setNewSlotInput] = useState('10:00');
  const [slotError, setSlotError] = useState('');
  const [savingAvailability, setSavingAvailability] = useState(false);
  const [availabilityFeedback, setAvailabilityFeedback] = useState('');

  // Client Booking Form State
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('');
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('+39 ');
  const [allergies, setAllergies] = useState('');
  const [gdprAccepted, setGdprAccepted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [formError, setFormError] = useState('');

  // Auth & Bookings State
  const [session, setSession] = useState(null);
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');
  const [bookings, setBookings] = useState([]);
  const [loadingBookings, setLoadingBookings] = useState(false);
  const [cancellingId, setCancellingId] = useState(null);

  const selectedService = useMemo(() => {
    return services.find((s) => s.id === selectedServiceId) || services[0] || null;
  }, [services, selectedServiceId]);

  const displayStudioName = studioName.trim() || t.defaultStudioName;

  const loadStudioProfile = async () => {
    const { data, error } = await supabase
      .from('studio_profile')
      .select('studio_name, location_text, maps_url, whatsapp_url, instagram_url, facebook_url')
      .eq('id', 1)
      .single();

    if (!error && data) {
      setStudioName(data.studio_name || '');
      setLocationText(data.location_text || '');
      setMapsUrl(data.maps_url || '');
      setWhatsappUrl(data.whatsapp_url || '');
      setInstagramUrl(data.instagram_url || '');
      setFacebookUrl(data.facebook_url || '');
    }
  };

  const loadServices = async () => {
    const { data, error } = await supabase
      .from('studio_services')
      .select('*')
      .order('created_at', { ascending: true });

    if (!error && Array.isArray(data)) {
      setServices(data);
      if (data.length > 0 && !data.some((item) => item.id === selectedServiceId)) {
        setSelectedServiceId(data[0].id);
      }
    }
  };

  const loadAvailability = async () => {
    const { data, error } = await supabase
      .from('studio_availability')
      .select('open_dates, time_slots')
      .eq('id', 1)
      .single();

    if (!error && data) {
      if (Array.isArray(data.open_dates)) {
        const sorted = [...data.open_dates].sort((a, b) => a.localeCompare(b));
        setOpenDates(sorted);
      }
      setAvailableSlots(Array.isArray(data.time_slots) ? data.time_slots : DEFAULT_TIME_SLOTS);
    }
  };

  const fetchBookings = async () => {
    setLoadingBookings(true);
    const { data, error } = await supabase
      .from('bookings')
      .select('*')
      .order('booking_date', { ascending: true })
      .order('booking_time', { ascending: true });

    if (!error && data) {
      setBookings(data);
    }
    setLoadingBookings(false);
  };

  useEffect(() => {
    loadStudioProfile();
    loadServices();
    loadAvailability();
    fetchBookings();

    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    setProfileFeedback('');

    const { error } = await supabase.from('studio_profile').upsert({
      id: 1,
      studio_name: studioName.trim() || null,
      location_text: locationText.trim() || null,
      maps_url: mapsUrl.trim() || null,
      whatsapp_url: whatsappUrl.trim() || null,
      instagram_url: instagramUrl.trim() || null,
      facebook_url: facebookUrl.trim() || null,
      updated_at: new Date().toISOString()
    });

    setSavingProfile(false);

    if (error) {
      setProfileFeedback(`Erro: ${error.message}`);
      return;
    }

    setProfileFeedback(t.profileSaved);
  };

  const handleAddService = async (e) => {
    e.preventDefault();
    setServiceError('');
    setServiceFeedback('');

    const cleanName = serviceNameInput.trim();
    const numericPrice = Number(String(servicePriceInput).replace(',', '.'));
    const cleanPhoto = servicePhotoInput.trim();
    const cleanDesc = serviceDescInput.trim();
    const cleanDuration = serviceDurationInput.trim() || '60 min';

    if (!cleanName || Number.isNaN(numericPrice) || numericPrice < 0) {
      setServiceError(t.serviceFormError);
      return;
    }

    setAddingService(true);

    const { data, error } = await supabase
      .from('studio_services')
      .insert([
        {
          name: cleanName,
          description: cleanDesc || null,
          price: numericPrice,
          duration: cleanDuration,
          image_url: cleanPhoto || null
        }
      ])
      .select()
      .single();

    setAddingService(false);

    if (error) {
      setServiceError(error.message);
      return;
    }

    if (data) {
      setServices((prev) => [...prev, data]);
      if (!selectedServiceId) {
        setSelectedServiceId(data.id);
      }
    }

    setServiceNameInput('');
    setServicePriceInput('');
    setServicePhotoInput('');
    setServiceDescInput('');
    setServiceFeedback(t.serviceAddedFeedback);
  };

  const handleDeleteService = async (serviceId) => {
    const { error } = await supabase.from('studio_services').delete().eq('id', serviceId);
    if (!error) {
      const updated = services.filter((s) => s.id !== serviceId);
      setServices(updated);
      if (selectedServiceId === serviceId) {
        setSelectedServiceId(updated[0]?.id || '');
      }
    }
  };

  const bookedByDate = useMemo(() => {
    const map = new Map();
    for (const item of bookings) {
      if (!map.has(item.booking_date)) {
        map.set(item.booking_date, new Set());
      }
      map.get(item.booking_date).add(item.booking_time);
    }
    return map;
  }, [bookings]);

  const isDateSoldOut = (dateKey) => {
    if (!openDates.includes(dateKey)) return false;
    if (availableSlots.length === 0) return true;
    const bookedSet = bookedByDate.get(dateKey) || new Set();
    return availableSlots.every((slot) => bookedSet.has(slot));
  };

  const isDateOpen = openDates.includes(bookingDate);
  const selectedDateSoldOut = isDateSoldOut(bookingDate);

  const bookedTimesForDate = useMemo(() => {
    return bookedByDate.get(bookingDate) || new Set();
  }, [bookedByDate, bookingDate]);

  useEffect(() => {
    if (!isDateOpen || selectedDateSoldOut) {
      setBookingTime('');
      return;
    }
    const firstFree = availableSlots.find((slot) => !bookedTimesForDate.has(slot));
    if (!bookingTime || bookedTimesForDate.has(bookingTime) || !availableSlots.includes(bookingTime)) {
      setBookingTime(firstFree || '');
    }
  }, [isDateOpen, selectedDateSoldOut, availableSlots, bookedTimesForDate, bookingTime]);

  const monthTitle = useMemo(() => {
    const locale = lang === 'pt' ? 'pt-BR' : lang === 'it' ? 'it-IT' : 'en-US';
    const label = new Date(calYear, calMonth, 1).toLocaleDateString(locale, {
      month: 'long',
      year: 'numeric'
    });
    return label.charAt(0).toUpperCase() + label.slice(1);
  }, [calYear, calMonth, lang]);

  const monthCells = useMemo(() => buildMonthCells(calYear, calMonth), [calYear, calMonth]);

  const handlePrevMonth = () => {
    if (calMonth === 0) {
      setCalMonth(11);
      setCalYear((y) => y - 1);
    } else {
      setCalMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (calMonth === 11) {
      setCalMonth(0);
      setCalYear((y) => y + 1);
    } else {
      setCalMonth((m) => m + 1);
    }
  };

  const toggleCalendarDayInAdmin = (dateKey) => {
    setAvailabilityFeedback('');
    setOpenDates((prev) =>
      prev.includes(dateKey)
        ? prev.filter((d) => d !== dateKey)
        : [...prev, dateKey].sort((a, b) => a.localeCompare(b))
    );
  };

  const handleAddCustomSlot = () => {
    setSlotError('');
    setAvailabilityFeedback('');

    const trimmed = newSlotInput.trim();
    if (!isValidTimeSlot(trimmed)) {
      setSlotError(t.invalidSlotError);
      return;
    }

    if (availableSlots.includes(trimmed)) {
      setSlotError(t.duplicateSlotError);
      return;
    }

    setAvailableSlots((prev) => [...prev, trimmed].sort((a, b) => a.localeCompare(b)));
  };

  const handleRemoveSlot = (slotToRemove) => {
    setSlotError('');
    setAvailabilityFeedback('');
    setAvailableSlots((prev) => prev.filter((slot) => slot !== slotToRemove));
  };

  const handleSaveAvailability = async () => {
    setSavingAvailability(true);
    setAvailabilityFeedback('');

    const { error } = await supabase.from('studio_availability').upsert({
      id: 1,
      open_dates: openDates,
      time_slots: availableSlots,
      updated_at: new Date().toISOString()
    });

    setSavingAvailability(false);

    if (error) {
      setAvailabilityFeedback(`Erro: ${error.message}`);
      return;
    }

    setAvailabilityFeedback(t.availabilitySaved);
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!selectedService) {
      setFormError(t.noServicesConfigured);
      return;
    }

    if (!bookingDate || !isDateOpen) {
      setFormError(t.dayClosed);
      return;
    }

    if (selectedDateSoldOut || !bookingTime || bookedTimesForDate.has(bookingTime)) {
      setFormError(t.slotTakenError);
      return;
    }

    if (!clientName.trim() || !clientPhone.trim() || !gdprAccepted) {
      setFormError('Please fill in all required fields and accept the GDPR notice.');
      return;
    }

    setSubmitting(true);

    const { data: existing, error: checkError } = await supabase
      .from('bookings')
      .select('id')
      .eq('booking_date', bookingDate)
      .eq('booking_time', bookingTime)
      .limit(1);

    if (checkError) {
      setSubmitting(false);
      setFormError(checkError.message);
      return;
    }

    if (existing && existing.length > 0) {
      setSubmitting(false);
      await fetchBookings();
      setFormError(t.slotTakenError);
      return;
    }

    const { error } = await supabase.from('bookings').insert([
      {
        client_name: clientName.trim(),
        client_phone: clientPhone.trim(),
        service_name: selectedService.name,
        booking_date: bookingDate,
        booking_time: bookingTime,
        price: Number(selectedService.price || 0),
        allergies: allergies.trim() || null,
        gdpr_accepted: gdprAccepted
      }
    ]);

    setSubmitting(false);

    if (error) {
      console.error('Supabase insert error:', error);
      setFormError(`Error saving booking: ${error.message}`);
      return;
    }

    await fetchBookings();
    setBookingSuccess(true);
    setClientName('');
    setClientPhone('+39 ');
    setAllergies('');
    setGdprAccepted(false);
  };

  const handleCancelBooking = async (bookingId) => {
    setCancellingId(bookingId);
    const { error } = await supabase.from('bookings').delete().eq('id', bookingId);
    setCancellingId(null);

    if (!error) {
      setBookings((prev) => prev.filter((item) => item.id !== bookingId));
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError('');

    const { error } = await supabase.auth.signInWithPassword({
      email: authEmail.trim(),
      password: authPassword
    });

    setAuthLoading(false);

    if (error) {
      setAuthError(error.message);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  const openWhatsAppReminder = (booking) => {
    const cleanPhone = booking.client_phone.replace(/\D/g, '');
    const text = encodeURIComponent(
      t.whatsappMsg(
        displayStudioName,
        booking.client_name,
        booking.service_name,
        booking.booking_date,
        booking.booking_time
      )
    );
    window.open(`https://wa.me/${cleanPhone}?text=${text}`, '_blank');
  };

  const totalRevenue = bookings.reduce((sum, item) => sum + Number(item.price || 0), 0);

  const clientWhatsAppHref = normalizeWhatsAppHref(whatsappUrl);
  const clientInstagramHref = normalizeSocialHref(instagramUrl);
  const clientFacebookHref = normalizeSocialHref(facebookUrl);
  const clientMapsHref = normalizeSocialHref(mapsUrl);
  const hasAnyStudioInfo =
    Boolean(locationText.trim()) ||
    Boolean(clientMapsHref) ||
    Boolean(clientWhatsAppHref) ||
    Boolean(clientInstagramHref) ||
    Boolean(clientFacebookHref);

  return (
    <div className="min-h-screen bg-stone-50 text-stone-800 font-sans">
      <header className="bg-white border-b border-stone-200 sticky top-0 z-20">
        <div className="max-w-5xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-rose-600 text-white flex items-center justify-center shadow-sm">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold text-lg tracking-tight text-stone-900 leading-none">
                {displayStudioName}{' '}
                <span className="text-xs font-medium text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full ml-1">
                  EU
                </span>
              </h1>
              <p className="text-xs text-stone-500 mt-0.5">{t.brandSubtitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center bg-stone-100 rounded-lg p-1 text-xs font-medium">
              <Globe className="w-3.5 h-3.5 text-stone-500 mx-1.5" />
              {['en', 'it', 'pt'].map((code) => (
                <button
                  key={code}
                  onClick={() => setLang(code)}
                  className={`px-2 py-1 rounded-md uppercase transition ${
                    lang === code
                      ? 'bg-white text-stone-900 shadow-xs font-semibold'
                      : 'text-stone-500 hover:text-stone-800'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            <div className="flex bg-stone-100 rounded-lg p-1 text-xs font-medium">
              <button
                onClick={() => setView('client')}
                className={`px-3 py-1.5 rounded-md transition ${
                  view === 'client'
                    ? 'bg-rose-600 text-white shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {t.clientTab}
              </button>
              <button
                onClick={() => setView('admin')}
                className={`px-3 py-1.5 rounded-md transition flex items-center gap-1 ${
                  view === 'admin'
                    ? 'bg-stone-900 text-white shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                <Lock className="w-3 h-3" />
                {t.adminTab}
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {view === 'client' ? (
          <div className="bg-white rounded-2xl shadow-sm border border-stone-200 overflow-hidden">
            <div className="bg-gradient-to-r from-rose-600 to-rose-500 px-6 py-7 text-white">
              <p className="text-xs font-semibold uppercase tracking-wider text-rose-100 mb-1">
                {displayStudioName}
              </p>
              <h2 className="text-2xl font-bold">{t.heroTitle}</h2>
              <p className="text-rose-100 text-sm mt-1">{t.heroDesc}</p>

              {hasAnyStudioInfo && (
                <div className="mt-5 pt-4 border-t border-white/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  {locationText.trim() && (
                    <div className="flex items-center gap-2 text-xs text-white/95">
                      <MapPin className="w-4 h-4 shrink-0 text-rose-100" />
                      <span>{locationText.trim()}</span>
                      {clientMapsHref && (
                        <a
                          href={clientMapsHref}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 underline font-semibold text-white hover:text-rose-100 ml-1"
                        >
                          {t.openInMaps}
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-2">
                    {clientWhatsAppHref && (
                      <a
                        href={clientWhatsAppHref}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 bg-white text-stone-900 hover:bg-rose-50 text-xs font-semibold px-3 py-1.5 rounded-xl shadow-2xs transition"
                      >
                        <span aria-hidden="true">💬</span>
                        {t.whatsappBtnLabel}
                      </a>
                    )}
                    {clientInstagramHref && (
                      <a
                        href={clientInstagramHref}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 bg-white text-stone-900 hover:bg-rose-50 text-xs font-semibold px-3 py-1.5 rounded-xl shadow-2xs transition"
                      >
                        <span aria-hidden="true">📸</span>
                        {t.instagramBtnLabel}
                      </a>
                    )}
                    {clientFacebookHref && (
                      <a
                        href={clientFacebookHref}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 bg-white text-stone-900 hover:bg-rose-50 text-xs font-semibold px-3 py-1.5 rounded-xl shadow-2xs transition"
                      >
                        <span aria-hidden="true">📘</span>
                        {t.facebookBtnLabel}
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>

            {bookingSuccess ? (
              <div className="p-10 text-center space-y-4">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h3 className="text-xl font-bold text-stone-900">{t.bookingSuccessTitle}</h3>
                <p className="text-stone-600 max-w-md mx-auto text-sm">{t.bookingSuccessDesc}</p>
                <button
                  onClick={() => setBookingSuccess(false)}
                  className="mt-4 inline-flex items-center gap-2 bg-stone-900 text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-stone-800 transition"
                >
                  {t.bookAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="p-6 md:p-8 space-y-8">
                <div>
                  <label className="block text-sm font-semibold text-stone-900 mb-3">
                    {t.selectService}
                  </label>

                  {services.length === 0 ? (
                    <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 px-4 py-3 rounded-xl">
                      {t.noServicesConfigured}
                    </p>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {services.map((service) => {
                        const active = selectedService?.id === service.id;
                        return (
                          <button
                            type="button"
                            key={service.id}
                            onClick={() => setSelectedServiceId(service.id)}
                            className={`text-left p-3.5 rounded-xl border-2 transition flex gap-3 items-start ${
                              active
                                ? 'border-rose-600 bg-rose-50/50'
                                : 'border-stone-200 hover:border-stone-300'
                            }`}
                          >
                            {service.image_url && (
                              <img
                                src={service.image_url}
                                alt={service.name}
                                className="w-16 h-16 rounded-lg object-cover shrink-0 border border-stone-200"
                              />
                            )}
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-2">
                                <p className="font-semibold text-stone-900 text-sm leading-snug">
                                  {service.name}
                                </p>
                                <span className="font-bold text-rose-600 text-sm shrink-0">
                                  €{Number(service.price || 0)}
                                </span>
                              </div>
                              {service.description && (
                                <p className="text-xs text-stone-500 mt-1 line-clamp-2">
                                  {service.description}
                                </p>
                              )}
                              {service.duration && (
                                <p className="text-[11px] text-stone-400 mt-1.5 flex items-center gap-1">
                                  <Clock className="w-3 h-3" /> {service.duration}
                                </p>
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label className="block text-sm font-semibold text-stone-900">
                      {t.selectDateTime}
                    </label>
                    <div className="flex items-center gap-3 text-xs font-medium">
                      <span className="inline-flex items-center gap-1.5 text-emerald-800">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                        {t.legendOpen}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-amber-800">
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
                        {t.legendSoldOut}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-stone-500">
                        <span className="w-2.5 h-2.5 rounded-full bg-stone-300"></span>
                        {t.legendClosed}
                      </span>
                    </div>
                  </div>

                  <div className="border border-stone-200 rounded-2xl p-4 bg-stone-50/50 space-y-3">
                    <div className="flex items-center justify-between">
                      <button
                        type="button"
                        onClick={handlePrevMonth}
                        className="p-2 rounded-lg bg-white border border-stone-200 hover:bg-stone-100 text-stone-700"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <span className="font-bold text-sm text-stone-900">{monthTitle}</span>
                      <button
                        type="button"
                        onClick={handleNextMonth}
                        className="p-2 rounded-lg bg-white border border-stone-200 hover:bg-stone-100 text-stone-700"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-7 gap-1.5 text-center text-[11px] font-semibold text-stone-500">
                      {t.daysShort.map((d) => (
                        <div key={d} className="py-1">
                          {d}
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-7 gap-1.5">
                      {monthCells.map((cell, index) => {
                        if (!cell) {
                          return <div key={`empty-${index}`} className="h-14 rounded-xl" />;
                        }

                        const open = openDates.includes(cell.dateKey);
                        const soldOut = open && isDateSoldOut(cell.dateKey);
                        const selected = bookingDate === cell.dateKey;
                        const disabled = !open || soldOut;

                        let dayClasses =
                          'bg-white text-stone-400 border-stone-200 cursor-not-allowed';
                        if (soldOut) {
                          dayClasses =
                            'bg-amber-50 text-amber-800 border-amber-300 cursor-not-allowed';
                        } else if (open) {
                          dayClasses = selected
                            ? 'bg-emerald-600 text-white border-emerald-700 ring-2 ring-emerald-300'
                            : 'bg-emerald-100 text-emerald-900 border-emerald-300 hover:bg-emerald-200';
                        }

                        return (
                          <button
                            type="button"
                            key={cell.dateKey}
                            disabled={disabled}
                            onClick={() => setBookingDate(cell.dateKey)}
                            className={`h-14 rounded-xl border flex flex-col items-center justify-center transition ${dayClasses}`}
                          >
                            <span className="text-xs font-bold leading-none">{cell.day}</span>
                            {soldOut && (
                              <span className="text-[9px] font-bold uppercase mt-1 leading-none">
                                {t.soldOutBadge}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    {!bookingDate ? (
                      <p className="text-xs text-stone-600 bg-stone-50 border border-stone-200 px-3.5 py-2.5 rounded-xl">
                        {t.pickOpenDayHint}
                      </p>
                    ) : !isDateOpen ? (
                      <p className="text-xs text-stone-600 bg-stone-100 border border-stone-200 px-3.5 py-2.5 rounded-xl">
                        {t.dayClosed}
                      </p>
                    ) : selectedDateSoldOut ? (
                      <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 px-3.5 py-2.5 rounded-xl">
                        {t.daySoldOut}
                      </p>
                    ) : availableSlots.length === 0 ? (
                      <p className="text-xs text-stone-500 bg-stone-50 border border-stone-200 px-3.5 py-2.5 rounded-xl">
                        {t.noSlotsForDay}
                      </p>
                    ) : (
                      <div className="space-y-2">
                        <p className="text-xs font-semibold text-stone-700">{bookingDate}</p>
                        <div className="flex flex-wrap gap-2">
                          {availableSlots.map((slot) => {
                            const isBooked = bookedTimesForDate.has(slot);
                            const isSelected = bookingTime === slot && !isBooked;
                            return (
                              <button
                                type="button"
                                key={slot}
                                disabled={isBooked}
                                onClick={() => setBookingTime(slot)}
                                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition ${
                                  isBooked
                                    ? 'bg-stone-100 text-stone-400 border-stone-200 line-through cursor-not-allowed'
                                    : isSelected
                                      ? 'bg-stone-900 text-white border-stone-900'
                                      : 'bg-white text-stone-700 border-stone-300 hover:border-stone-400'
                                }`}
                              >
                                {slot}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="block text-sm font-semibold text-stone-900">
                    {t.yourDetails}
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-stone-600 mb-1">
                        {t.fullName} *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Giulia Rossi"
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-stone-600 mb-1">
                        {t.phone} *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+39 333 1234567"
                        value={clientPhone}
                        onChange={(e) => setClientPhone(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-stone-600 mb-1">
                      {t.allergiesLabel}
                    </label>
                    <textarea
                      rows={2}
                      placeholder={t.allergiesPlaceholder}
                      value={allergies}
                      onChange={(e) => setAllergies(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
                    />
                  </div>

                  <label className="flex items-start gap-3 p-4 rounded-xl bg-stone-50 border border-stone-200 cursor-pointer">
                    <input
                      type="checkbox"
                      required
                      checked={gdprAccepted}
                      onChange={(e) => setGdprAccepted(e.target.checked)}
                      className="mt-1 rounded text-rose-600 focus:ring-rose-500"
                    />
                    <span className="text-xs text-stone-600 leading-relaxed flex items-start gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      {t.gdprText}
                    </span>
                  </label>
                </div>

                {formError && (
                  <p className="text-xs text-red-600 bg-red-50 border border-red-200 px-3 py-2 rounded-lg">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={
                    submitting || !selectedService || !isDateOpen || selectedDateSoldOut || !bookingTime
                  }
                  className="w-full bg-rose-600 hover:bg-rose-700 disabled:opacity-50 text-white font-semibold py-3.5 rounded-xl shadow-sm transition flex items-center justify-center gap-2 text-sm"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      {t.submitting}
                    </>
                  ) : (
                    <>
                      <Calendar className="w-4 h-4" />
                      {t.confirmBooking}
                      {selectedService ? ` — €${Number(selectedService.price || 0)}` : ''}
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        ) : !session ? (
          <div className="max-w-md mx-auto bg-white rounded-2xl shadow-sm border border-stone-200 p-8">
            <div className="w-12 h-12 rounded-xl bg-stone-900 text-white flex items-center justify-center mb-4">
              <Lock className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-bold text-stone-900">{t.adminLoginTitle}</h2>
            <p className="text-xs text-stone-500 mt-1 mb-6">{t.adminLoginDesc}</p>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">{t.email}</label>
                <input
                  type="email"
                  required
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  placeholder="admin@glowdesk.eu"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-stone-900"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">{t.password}</label>
                <input
                  type="password"
                  required
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-stone-900"
                />
              </div>

              {authError && (
                <p className="text-xs text-red-600 bg-red-50 border border-red-200 px-3 py-2 rounded-lg">
                  {authError}
                </p>
              )}

              <button
                type="submit"
                disabled={authLoading}
                className="w-full bg-stone-900 hover:bg-stone-800 text-white font-semibold py-3 rounded-xl text-sm transition flex items-center justify-center gap-2"
              >
                {authLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    {t.signingIn}
                  </>
                ) : (
                  t.signIn
                )}
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-stone-200">
              <div className="flex items-center gap-2 text-xs text-stone-600">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                <span>{session.user.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    loadStudioProfile();
                    loadServices();
                    fetchBookings();
                    loadAvailability();
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 transition"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${loadingBookings ? 'animate-spin' : ''}`} />
                  {t.refresh}
                </button>
                <button
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 transition"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  {t.logout}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-stone-200">
                <div className="flex items-center justify-between text-stone-500 text-xs font-medium">
                  <span>{t.totalRevenue}</span>
                  <Euro className="w-4 h-4 text-emerald-600" />
                </div>
                <p className="text-2xl font-bold text-stone-900 mt-2">€{totalRevenue.toFixed(2)}</p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-stone-200">
                <div className="flex items-center justify-between text-stone-500 text-xs font-medium">
                  <span>{t.totalBookings}</span>
                  <Calendar className="w-4 h-4 text-rose-600" />
                </div>
                <p className="text-2xl font-bold text-stone-900 mt-2">{bookings.length}</p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-stone-200">
                <div className="flex items-center justify-between text-stone-500 text-xs font-medium">
                  <span>{t.gdprCompliance}</span>
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                </div>
                <p className="text-lg font-bold text-emerald-700 mt-2">{t.gdprActive}</p>
              </div>
            </div>

            {/* Studio Name, Location & Social Links */}
            <div className="bg-white rounded-2xl border border-stone-200 p-6 space-y-5">
              <div>
                <h3 className="font-bold text-stone-900 text-base flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-rose-600" />
                  {t.profileTitle}
                </h3>
                <p className="text-xs text-stone-500 mt-0.5">{t.profileDesc}</p>
              </div>

              <form onSubmit={handleSaveProfile} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1">
                      {t.studioNameLabel}
                    </label>
                    <input
                      type="text"
                      value={studioName}
                      onChange={(e) => setStudioName(e.target.value)}
                      placeholder={t.studioNamePlaceholder}
                      className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1">
                      {t.locationTextLabel}
                    </label>
                    <input
                      type="text"
                      value={locationText}
                      onChange={(e) => setLocationText(e.target.value)}
                      placeholder={t.locationTextPlaceholder}
                      className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1">
                      {t.mapsUrlLabel}
                    </label>
                    <input
                      type="url"
                      value={mapsUrl}
                      onChange={(e) => setMapsUrl(e.target.value)}
                      placeholder={t.mapsUrlPlaceholder}
                      className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1">
                      💬 {t.whatsappUrlLabel}
                    </label>
                    <input
                      type="text"
                      value={whatsappUrl}
                      onChange={(e) => setWhatsappUrl(e.target.value)}
                      placeholder={t.whatsappUrlPlaceholder}
                      className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1">
                      📸 {t.instagramUrlLabel}
                    </label>
                    <input
                      type="text"
                      value={instagramUrl}
                      onChange={(e) => setInstagramUrl(e.target.value)}
                      placeholder={t.instagramUrlPlaceholder}
                      className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1">
                      📘 {t.facebookUrlLabel}
                    </label>
                    <input
                      type="text"
                      value={facebookUrl}
                      onChange={(e) => setFacebookUrl(e.target.value)}
                      placeholder={t.facebookUrlPlaceholder}
                      className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500"
                    />
                  </div>
                </div>

                {profileFeedback && (
                  <p className="text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-2 rounded-lg">
                    {profileFeedback}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={savingProfile}
                  className="inline-flex items-center gap-1.5 bg-stone-900 hover:bg-stone-800 disabled:opacity-60 text-white text-xs font-semibold px-4 py-2 rounded-xl transition"
                >
                  {savingProfile ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Save className="w-3.5 h-3.5" />
                  )}
                  {savingProfile ? t.savingProfile : t.saveProfileBtn}
                </button>
              </form>
            </div>

            {/* Studio Procedures Manager */}
            <div className="bg-white rounded-2xl border border-stone-200 p-6 space-y-5">
              <div>
                <h3 className="font-bold text-stone-900 text-base flex items-center gap-2">
                  <Scissors className="w-4 h-4 text-rose-600" />
                  {t.servicesManagerTitle}
                </h3>
                <p className="text-xs text-stone-500 mt-0.5">{t.servicesManagerDesc}</p>
              </div>

              <form onSubmit={handleAddService} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1">
                      {t.serviceNameLabel} *
                    </label>
                    <input
                      type="text"
                      required
                      value={serviceNameInput}
                      onChange={(e) => setServiceNameInput(e.target.value)}
                      placeholder={t.serviceNamePlaceholder}
                      className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1">
                      {t.servicePriceLabel} *
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      required
                      value={servicePriceInput}
                      onChange={(e) => setServicePriceInput(e.target.value)}
                      placeholder="75"
                      className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1">
                      {t.serviceDurationLabel}
                    </label>
                    <input
                      type="text"
                      value={serviceDurationInput}
                      onChange={(e) => setServiceDurationInput(e.target.value)}
                      placeholder="90 min"
                      className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="flex items-center justify-between text-xs font-medium text-stone-700 mb-1">
                    <span className="inline-flex items-center gap-1">
                      <ImageIcon className="w-3.5 h-3.5 text-stone-400" />
                      {t.servicePhotoLabel}
                    </span>
                    <span className="text-[11px] text-stone-400">{t.optionalBadge}</span>
                  </label>
                  <input
                    type="url"
                    value={servicePhotoInput}
                    onChange={(e) => setServicePhotoInput(e.target.value)}
                    placeholder={t.servicePhotoPlaceholder}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1">
                    {t.serviceDescLabel}
                  </label>
                  <textarea
                    rows={2}
                    value={serviceDescInput}
                    onChange={(e) => setServiceDescInput(e.target.value)}
                    placeholder={t.serviceDescPlaceholder}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500"
                  />
                </div>

                {serviceError && (
                  <p className="text-xs text-red-600 bg-red-50 border border-red-200 px-3 py-2 rounded-lg">
                    {serviceError}
                  </p>
                )}

                {serviceFeedback && (
                  <p className="text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-2 rounded-lg">
                    {serviceFeedback}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={addingService}
                  className="inline-flex items-center gap-1.5 bg-rose-600 hover:bg-rose-700 disabled:opacity-60 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition"
                >
                  {addingService ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Plus className="w-3.5 h-3.5" />
                  )}
                  {addingService ? t.addingService : t.addServiceBtn}
                </button>
              </form>

              <div className="border-t border-stone-200 pt-4">
                {services.length === 0 ? (
                  <p className="text-xs text-stone-400">{t.noServicesInAdmin}</p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {services.map((service) => (
                      <div
                        key={service.id}
                        className="p-3.5 rounded-xl border border-stone-200 bg-stone-50/50 flex items-start justify-between gap-3"
                      >
                        <div className="flex gap-3 min-w-0">
                          {service.image_url && (
                            <img
                              src={service.image_url}
                              alt={service.name}
                              className="w-12 h-12 rounded-lg object-cover shrink-0 border border-stone-200"
                            />
                          )}
                          <div className="min-w-0">
                            <p className="font-semibold text-stone-900 text-xs truncate">
                              {service.name} — €{Number(service.price || 0)}
                            </p>
                            {service.description && (
                              <p className="text-[11px] text-stone-500 mt-0.5 line-clamp-2">
                                {service.description}
                              </p>
                            )}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteService(service.id)}
                          aria-label={`Delete ${service.name}`}
                          className="text-stone-400 hover:text-rose-600 transition shrink-0 p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Admin Visual Calendar + Custom Hours */}
            <div className="bg-white rounded-2xl border border-stone-200 p-6 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-bold text-stone-900 text-base flex items-center gap-2">
                    <SlidersHorizontal className="w-4 h-4 text-rose-600" />
                    {t.availabilityTitle}
                  </h3>
                  <p className="text-xs text-stone-500 mt-0.5">{t.availabilityDesc}</p>
                </div>

                <button
                  type="button"
                  onClick={handleSaveAvailability}
                  disabled={savingAvailability}
                  className="inline-flex items-center gap-1.5 bg-stone-900 hover:bg-stone-800 disabled:opacity-60 text-white text-xs font-semibold px-4 py-2 rounded-xl transition"
                >
                  {savingAvailability ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Save className="w-3.5 h-3.5" />
                  )}
                  {savingAvailability ? t.savingAvailability : t.saveAvailability}
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-1 items-start">
                <div className="border border-stone-200 rounded-2xl p-4 bg-stone-50/50 space-y-3">
                  <p className="text-xs font-semibold text-stone-700">{t.calendarMonthLabel}</p>

                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={handlePrevMonth}
                      className="p-1.5 rounded-lg bg-white border border-stone-200 hover:bg-stone-100 text-stone-700"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="font-bold text-xs text-stone-900">{monthTitle}</span>
                    <button
                      type="button"
                      onClick={handleNextMonth}
                      className="p-1.5 rounded-lg bg-white border border-stone-200 hover:bg-stone-100 text-stone-700"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-semibold text-stone-500">
                    {t.daysShort.map((d) => (
                      <div key={d} className="py-1">
                        {d}
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-7 gap-1">
                    {monthCells.map((cell, index) => {
                      if (!cell) {
                        return <div key={`admin-empty-${index}`} className="h-10 rounded-lg" />;
                      }

                      const isSelectedGreen = openDates.includes(cell.dateKey);
                      return (
                        <button
                          type="button"
                          key={cell.dateKey}
                          onClick={() => toggleCalendarDayInAdmin(cell.dateKey)}
                          className={`h-10 rounded-lg border text-xs font-bold transition ${
                            isSelectedGreen
                              ? 'bg-emerald-600 text-white border-emerald-700 shadow-2xs'
                              : 'bg-white text-stone-600 border-stone-200 hover:border-stone-400'
                          }`}
                        >
                          {cell.day}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="text-xs font-semibold text-stone-700">{t.openSlots}</p>

                  <div className="flex items-center gap-2">
                    <input
                      type="time"
                      value={newSlotInput}
                      onChange={(e) => setNewSlotInput(e.target.value)}
                      className="px-3 py-1.5 rounded-xl border border-stone-300 text-xs font-semibold text-stone-800 focus:outline-none focus:ring-2 focus:ring-stone-900"
                    />
                    <button
                      type="button"
                      onClick={handleAddCustomSlot}
                      className="inline-flex items-center gap-1 bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold px-3 py-1.5 rounded-xl transition"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      {t.addSlotBtn}
                    </button>
                  </div>

                  {slotError && (
                    <p className="text-xs text-red-600 bg-red-50 border border-red-200 px-2.5 py-1.5 rounded-lg">
                      {slotError}
                    </p>
                  )}

                  <div className="flex flex-wrap gap-2">
                    {availableSlots.map((slot) => (
                      <span
                        key={slot}
                        className="inline-flex items-center gap-1.5 bg-stone-900 text-white px-3 py-1.5 rounded-xl text-xs font-semibold"
                      >
                        {slot}
                        <button
                          type="button"
                          onClick={() => handleRemoveSlot(slot)}
                          aria-label={`Remove ${slot}`}
                          className="text-stone-300 hover:text-white transition"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {availabilityFeedback && (
                <p className="text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-2 rounded-lg">
                  {availabilityFeedback}
                </p>
              )}
            </div>

            <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden">
              <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between">
                <h3 className="font-bold text-stone-900 text-base">{t.upcomingAppointments}</h3>
              </div>

              {loadingBookings ? (
                <div className="p-10 text-center text-stone-500 text-sm flex items-center justify-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" /> Loading...
                </div>
              ) : bookings.length === 0 ? (
                <div className="p-10 text-center text-stone-500 text-sm">{t.noBookings}</div>
              ) : (
                <div className="divide-y divide-stone-200">
                  {bookings.map((booking) => {
                    const isCancelling = cancellingId === booking.id;
                    return (
                      <div
                        key={booking.id}
                        className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-stone-50/60 transition"
                      >
                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-bold text-stone-900 text-sm flex items-center gap-1.5">
                              <User className="w-3.5 h-3.5 text-stone-400" />
                              {booking.client_name}
                            </span>
                            <span className="text-xs font-semibold bg-rose-50 text-rose-700 px-2.5 py-0.5 rounded-full">
                              {booking.service_name} (€{booking.price})
                            </span>
                          </div>

                          <div className="flex flex-wrap items-center gap-4 text-xs text-stone-500">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5" /> {booking.booking_date}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5" /> {booking.booking_time}
                            </span>
                            <span className="flex items-center gap-1">
                              <Phone className="w-3.5 h-3.5" /> {booking.client_phone}
                            </span>
                          </div>

                          <div className="pt-1">
                            {booking.allergies ? (
                              <span className="inline-flex items-center gap-1.5 text-xs bg-amber-50 text-amber-800 border border-amber-200 px-2.5 py-1 rounded-lg">
                                <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                                <strong>{t.allergyAlert}</strong> {booking.allergies}
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-xs text-stone-400">
                                <FileText className="w-3 h-3" /> {t.noAllergies}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          <button
                            onClick={() => openWhatsAppReminder(booking)}
                            className="inline-flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition"
                          >
                            <MessageCircle className="w-4 h-4" />
                            {t.whatsappReminder}
                          </button>

                          <button
                            type="button"
                            disabled={isCancelling}
                            onClick={() => handleCancelBooking(booking.id)}
                            className="inline-flex items-center justify-center gap-1.5 bg-rose-50 hover:bg-rose-100 disabled:opacity-60 text-rose-700 border border-rose-200 text-xs font-semibold px-3.5 py-2.5 rounded-xl transition"
                          >
                            {isCancelling ? (
                              <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                              <Trash2 className="w-4 h-4" />
                            )}
                            {isCancelling ? t.cancellingBooking : t.cancelBooking}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}