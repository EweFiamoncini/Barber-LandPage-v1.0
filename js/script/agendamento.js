export function initAgendamento() {
  // Substitua o link abaixo pela URL do seu Horário de Agendamento do Google Agenda
  const googleCalendarUrl = 'https://calendar.app.google/Zh7WyPmnUgfW8fNS6';

  const agendarBtns = document.querySelectorAll('#agendar-btn, .btn-agendar-card');

  agendarBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Abre o Google Agenda em uma nova aba
      window.open(googleCalendarUrl, '_blank');
    });
  });
}
