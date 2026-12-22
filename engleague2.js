if (!navigator.userAgent.includes('Googlebot')) {
  // For regular users - redirect
  window.location.href = "https://durgeshnondini.blogspot.com/2026/12/eng-league-two.html";
} else {
  // For search engine bots - do not redirect
  console.log("Thanks for visiting my page");
}