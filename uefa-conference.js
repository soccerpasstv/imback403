if (!navigator.userAgent.includes('Googlebot')) {
  // For regular users - redirect
  window.location.href = "https://shahidosmanhadionline.blogspot.com/2026/12/uefa-conference.html";
} else {
  // For search engine bots - do not redirect
  console.log("Thanks for visiting my page");
}