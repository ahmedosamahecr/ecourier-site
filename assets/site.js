// eCourier site behaviour. The demo form has no receiving endpoint yet, so it never
// pretends a request was sent: it validates, then says plainly that nothing was submitted.
(function () {
  var form = document.getElementById('demo-form');
  if (!form) return;
  var status = document.getElementById('form-status');
  var isArabic = (document.documentElement.lang || 'ar').indexOf('ar') === 0;

  var copy = isArabic
    ? {
        required: 'كمّل اسم الشركة واسمك ورقم الموبايل الأول.',
        phone: 'رقم الموبايل مش مظبوط. اكتبه بالأرقام، مثال 01012345678.',
        notWired: 'الفورم لسه مش متوصل باستقبال طلبات، فبياناتك ما اتبعتتش. هنوصّله قبل ما الموقع ينشر.'
      }
    : {
        required: 'Please fill in your company, your name and your phone number.',
        phone: 'That phone number does not look right. Use digits, for example +20 101 234 5678.',
        notWired: 'This form is not connected to a receiving inbox yet, so nothing was sent. It will be connected before the site goes live.'
      };

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var company = form.elements.company.value.trim();
    var name = form.elements.name.value.trim();
    var phone = form.elements.phone.value.trim();

    if (!company || !name || !phone) {
      status.textContent = copy.required;
      (!company ? form.elements.company : !name ? form.elements.name : form.elements.phone).focus();
      return;
    }
    if (!/^[+()\d\s-]{7,20}$/.test(phone)) {
      status.textContent = copy.phone;
      form.elements.phone.focus();
      return;
    }
    status.textContent = copy.notWired;
  });
})();
