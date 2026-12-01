/* Render The Up & Down Club from club-content.js. */
(function () {
  "use strict";

  var content = window.upAndDownClubContent || {};
  var vlogs = Array.isArray(content.vlogs) ? content.vlogs : [];
  var clips = Array.isArray(content.clips) ? content.clips.slice(0, 3) : [];
  var vlogList = document.getElementById("club-vlog-list");
  var clipsSection = document.getElementById("club-clips");
  var clipGrid = document.getElementById("club-clip-grid");

  function textElement(tag, className, value) {
    var element = document.createElement(tag);
    if (className) element.className = className;
    element.textContent = value || "";
    return element;
  }

  function safeYouTubeId(value) {
    var id = String(value || "").trim();
    return /^[A-Za-z0-9_-]{6,20}$/.test(id) ? id : "";
  }

  if (vlogList && vlogs.length) {
    vlogList.textContent = "";
    vlogs.forEach(function (vlog) {
      var videoId = safeYouTubeId(vlog.youtubeId);
      if (!videoId) return;

      var article = document.createElement("article");
      article.className = "club-vlog-card";
      var copy = document.createElement("div");
      copy.className = "club-vlog-copy";
      copy.appendChild(textElement("h3", "", vlog.title));
      copy.appendChild(textElement("p", "", vlog.description));

      var frame = document.createElement("div");
      frame.className = "club-video-embed";
      var iframe = document.createElement("iframe");
      iframe.src = "https://www.youtube-nocookie.com/embed/" + videoId + "?rel=0";
      iframe.title = vlog.title || "Short-game video from Andy Plester";
      iframe.loading = "lazy";
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      iframe.allowFullscreen = true;
      frame.appendChild(iframe);
      article.appendChild(copy);
      article.appendChild(frame);
      vlogList.appendChild(article);
    });
  }

  if (clipsSection && clipGrid && clips.length) {
    clips.forEach(function (clip) {
      if (!clip.url || !clip.thumbnail) return;
      var article = document.createElement("article");
      article.className = "club-clip-card";
      var image = document.createElement("img");
      image.src = clip.thumbnail;
      image.alt = clip.alt || "";
      image.width = 640;
      image.height = 360;
      image.loading = "lazy";
      image.decoding = "async";
      article.appendChild(image);
      var body = document.createElement("div");
      body.className = "club-clip-body";
      body.appendChild(textElement("h3", "", clip.title));
      var link = textElement("a", "club-clip-link", "Watch the clip");
      link.href = clip.url;
      link.target = "_blank";
      link.rel = "noopener";
      link.setAttribute("aria-label", "Watch the clip: " + (clip.title || "short-game video"));
      body.appendChild(link);
      article.appendChild(body);
      clipGrid.appendChild(article);
    });
    if (clipGrid.children.length) clipsSection.hidden = false;
  }
})();
