export default {
  fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === "www.gscfilters.com") {
      url.protocol = "https:";
      url.hostname = "gscfilters.com";
      return Response.redirect(url, 301);
    }
    return env.ASSETS.fetch(request);
  },
};
