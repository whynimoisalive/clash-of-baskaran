/* Offline pseudo-math renderer. Load assets/vendor/katex/katex.min.js first.
 * RichText.html is for prose; pass { literal: true } for answers/placeholders.
 * RichText.plain deliberately does not normalise or rewrite copied text.
 */
(function (root) {
  "use strict";

  var greek = {
    alpha: "\\alpha", beta: "\\beta", gamma: "\\gamma", delta: "\\delta",
    epsilon: "\\epsilon", zeta: "\\zeta", eta: "\\eta", theta: "\\theta",
    iota: "\\iota", kappa: "\\kappa", lambda: "\\lambda", mu: "\\mu",
    nu: "\\nu", xi: "\\xi", pi: "\\pi", rho: "\\rho", sigma: "\\sigma",
    tau: "\\tau", upsilon: "\\upsilon", phi: "\\phi", chi: "\\chi",
    psi: "\\psi", omega: "\\omega", Delta: "\\Delta", Gamma: "\\Gamma",
    Theta: "\\Theta", Lambda: "\\Lambda", Sigma: "\\Sigma", Phi: "\\Phi",
    Psi: "\\Psi", Omega: "\\Omega",
    "α": "\\alpha", "β": "\\beta", "γ": "\\gamma", "δ": "\\delta",
    "ε": "\\epsilon", "ζ": "\\zeta", "η": "\\eta", "θ": "\\theta",
    "ι": "\\iota", "κ": "\\kappa", "λ": "\\lambda", "μ": "\\mu",
    "ν": "\\nu", "ξ": "\\xi", "π": "\\pi", "ρ": "\\rho", "σ": "\\sigma",
    "τ": "\\tau", "υ": "\\upsilon", "φ": "\\phi", "χ": "\\chi",
    "ψ": "\\psi", "ω": "\\omega", "Δ": "\\Delta", "Γ": "\\Gamma",
    "Θ": "\\Theta", "Λ": "\\Lambda", "Φ": "\\Phi", "Ψ": "\\Psi", "Ω": "\\Omega"
  };
  var functions = /^(?:sqrt|abs|exp|log|ln|min|max|eval|cost|argmax|argmin|MST|Add-Effect|Del-Effect)$/;
  var callLetters = /^[fghkcxypqPoδγ]$/;
  var products = /^(?:bd|bm|ed|nd|bc|nm|mn)$/;
  var repairs = [
    ["Î”", "Δ"], ["Î±", "α"], ["Î²", "β"], ["Î³", "γ"], ["Î´", "δ"],
    ["Îµ", "ε"], ["Î·", "η"], ["Î¸", "θ"], ["Î»", "λ"], ["Î¼", "μ"],
    ["Ï€", "π"], ["Ï�", "ρ"], ["Ïƒ", "σ"], ["Ï„", "τ"], ["Ï†", "φ"],
    ["Ï‰", "ω"], ["âˆ‘", "Σ"], ["âˆž", "∞"], ["â‰¤", "≤"], ["â‰¥", "≥"],
    ["â‰ ", "≠"], ["â†’", "→"], ["â‡’", "⇒"], ["Ã—", "×"], ["Â·", "·"],
    ["≠", "≠"], ["−", "-"]
  ];
  var supers = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "ⁿ": "n", "⁺": "+", "⁻": "-" };
  var subs = { "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4", "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9" };

  function escape(value) {
    return value.replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function textHTML(value) { return escape(value).replace(/\r\n?|\n/g, "<br>"); }

  // Keep source offsets: repairing a broken Greek letter must not change prose
  // outside a formula, or the source text exposed to Copy for GPT.
  function normalise(value) {
    var source = "", starts = [], ends = [], i = 0;
    function add(piece, start, end) {
      source += piece;
      for (var k = 0; k < piece.length; k++) { starts.push(start); ends.push(end); }
    }
    while (i < value.length) {
      var start = i, found = false;
      for (var r = 0; r < repairs.length; r++) {
        if (value.slice(i, i + repairs[r][0].length) === repairs[r][0]) {
          i += repairs[r][0].length;
          add(repairs[r][1], start, i); found = true; break;
        }
      }
      if (found) continue;
      var table = supers[value[i]] ? supers : subs[value[i]] ? subs : null;
      if (table) {
        var script = "";
        while (table[value[i]]) { script += table[value[i]]; i++; }
        add((table === supers ? "^{" : "_{") + script + "}", start, i);
      } else { add(value[i], i, i + 1); i++; }
    }
    return { source: source, starts: starts, ends: ends };
  }

  function protectedRanges(source) {
    var ranges = [];
    function protect(start, end) { if (end > start) ranges.push([start, end]); }
    // OPS5's ^attribute notation is NOT exponentiation. Also keep actual
    // markup and complete IF/THEN rule definitions literal, not half-rendered.
    if (/<(?:svg|script|style|pre|code|iframe|span|div)\b/i.test(source) ||
        /\([A-Za-z][\w-]*\s+\^[A-Za-z]|\(MAKE\b|\bIF\b[^\n]*\bTHEN\b/.test(source) ||
        /(?:^|\n|\\n)\s*(?:(?:function|Function|def)\s+[A-Za-z_][\w]*\s*\(|(?:const|let|var|import|module|data)\s+|(?:OPEN|CLOSED)\s*<-|(?:\d+\.\s*)?(?:WHILE|RETURN)\b)/.test(source)) {
      return [[0, source.length]];
    }
    var codeLine = /^\s*(?:function\s|def\s|(?:const|let|var|import|module|data)\s|(?:while|for|if|else|return|where|case)\b|(?:OPEN|CLOSED)\s*(?:<-|=)|[a-z][\w']*\s*::|[a-z][\w']*\s+[a-z][\w']*(?:\s+[a-z][\w']*)*\s*=)/;
    var offset = 0;
    source.split(/(\n|\\n)/).forEach(function (line) {
      if (line === "\n" || line === "\\n") { offset += line.length; return; }
      if (codeLine.test(line) || /<-|:=|\+\+|\\[a-z]\s*->/.test(line)) {
        protect(offset, offset + line.length);
      } else {
        // Deliberately protect the rest of this line, not just a guessed
        // example: accepted answer syntax must remain byte-for-byte readable.
        var marker = /\banswer\s*format\b|\bformat\s*:|\(\s*format\b|\be\.g\.|\bEnter\b[^\n.!?]{0,180}?\bas\b/i.exec(line);
        if (marker) protect(offset + marker.index, offset + line.length);
      }
      offset += line.length;
    });
    var patterns = [
      /(`{1,3})[\s\S]*?\1/g,
      /\b(?:https?|file|ftp):\/\/[^\s<>]+|\bwww\.[^\s<>]+|\b(?:assets|data)\/[^\s<>]+|[A-Za-z]:\\[^\s<>]+/g,
      /\b[\w.-]+\.(?:js|css|html?|svg|png|jpe?g|webp|md)\b/g,
      /\b(?:A|AO|WA|IDA|SSS)\*/g,
      /\b(?:[A-Za-z\d]+\/){2,}[A-Za-z\d]+\b/g,
      /\b[01]{2,}\s*=\s*[+-]?(?:\d+(?:\.\d+)?|\.\d+)\b/g,
      /\b0\/1\b/g,
      /γ-1(?=\s*\()/g,
      /\b[A-Z](?:[a-z]|\d+)?\(\s*[gfh]\s*=[\d.∞,+\-\s=gfh]+\)/g,
      /\b(?:\d{4}[-/]\d{1,2}[-/]\d{1,2}|\d{1,2}:\d{2}(?::\d{2})?|v?\d+(?:\.\d+){2,}|(?:19|20)\d{2}s)\b/g,
      /\b\d+(?:\.\d+)?(?:ms|s|min|hr|hrs|days|MB|GB|KB|kHz|GHz)\b(?!\s*[(=<>])/g
    ];
    patterns.forEach(function (pattern) {
      var match;
      while ((match = pattern.exec(source))) protect(match.index, match.index + match[0].length);
    });
    var identifiers = /\b([A-Za-z]{2,})_(?:\{[^}]+\}|[A-Za-z\d]+)(?:\([^\n)]*\))?/g, identifier;
    while ((identifier = identifiers.exec(source))) {
      if (!greek[identifier[1]] && !/^(?:Sum|sum|argmax|argmin|log)$/.test(identifier[1])) protect(identifier.index, identifier.index + identifier[0].length);
    }
    ranges.sort(function (a, b) { return a[0] - b[0]; });
    var merged = [];
    ranges.forEach(function (range) {
      var last = merged[merged.length - 1];
      if (last && range[0] <= last[1]) last[1] = Math.max(last[1], range[1]);
      else merged.push(range);
    });
    return merged;
  }

  function node(tex, flags, extra) {
    var result = { tex: tex, flags: flags || {} };
    if (extra) Object.keys(extra).forEach(function (key) { result[key] = extra[key]; });
    return result;
  }
  function flags(a, b, feature) {
    var result = {};
    [a.flags, b && b.flags].forEach(function (value) {
      if (value) Object.keys(value).forEach(function (key) { if (value[key]) result[key] = true; });
    });
    if (feature) result[feature] = true;
    return result;
  }
  function body(value) { return value.body === undefined ? value.tex : value.body; }

  // A small expression grammar, not a prose-to-LaTeX substitution pipeline.
  // Unknown words, node IDs (S1, R5), and unmatched groups stop the parser.
  function Parser(source, start, end, mode) {
    this.source = source; this.pos = start; this.end = Math.min(end, start + 700);
    this.mode = mode || "top"; this.depth = 0;
  }
  Parser.prototype.space = function () { while (this.pos < this.end && /[ \t]/.test(this.source[this.pos])) this.pos++; };
  Parser.prototype.group = function (mode) {
    var start = this.pos, open = this.source[this.pos], close = { "(": ")", "[": "]", "{": "}", "|": "|" }[open];
    if (!close || ++this.depth > 12) { this.depth--; return null; }
    this.pos++;
    var oldMode = this.mode; this.mode = mode || "inner";
    var first = this.expression(), content = first ? first.tex : "", allFlags = first ? first.flags : {};
    if (!first) { this.mode = oldMode; this.pos = start; this.depth--; return null; }
    this.space();
    while (this.source[this.pos] === "," && this.pos < this.end) {
      this.pos++; this.space();
      var next = this.expression();
      if (!next) { this.mode = oldMode; this.pos = start; this.depth--; return null; }
      content += "," + next.tex; allFlags = flags(node("", allFlags), next); this.space();
    }
    this.mode = oldMode; this.depth--;
    if (this.source[this.pos] !== close || this.pos >= this.end) { this.pos = start; return null; }
    this.pos++;
    var left = open === "{" ? "\\{" : open, right = close === "}" ? "\\}" : close;
    return node("\\left" + left + " " + content + " \\right" + right, allFlags, { body: content, grouped: true });
  };
  Parser.prototype.script = function () {
    this.space();
    var start = this.pos, c = this.source[this.pos], value;
    if (c === "{" || c === "(") value = this.group("script");
    else {
      var match = /^(?:[+-]?\d+|[A-Za-z]+|[α-ωΑ-Ω∞])/.exec(this.source.slice(this.pos, this.end));
      if (match) {
        var word = match[0], tex = greek[word] || (word === "inf" || word === "infinity" || word === "∞" ? "\\infty" : null);
        if (!tex) {
          if (/^[+-]?\d+$/.test(word) || /^[a-z]{1,3}$/.test(word) || /^[A-Z]$/.test(word)) tex = word;
          else if (/^[A-Za-z]+$/.test(word)) tex = "\\mathrm{" + word + "}";
        }
        if (tex) { this.pos += word.length; value = node(tex); }
      }
    }
    if (!value) this.pos = start;
    return value;
  };
  Parser.prototype.primary = function () {
    this.space();
    var start = this.pos, c = this.source[this.pos], value, word = "", operator = false, fn = false;
    if (this.pos >= this.end) return null;
    if (c === "(" || c === "[" || c === "|") {
      value = this.group(this.mode === "script" ? "script" : "inner");
      if (value && c === "|") { value.flags.function = true; value.body = undefined; }
    } else if (/\d/.test(c) || (c === "." && /\d/.test(this.source[this.pos + 1]))) {
      var number = /^(?:\d{1,3}(?:,\d{3})+(?!\d)|\d+)(?:\.\d+)?|^\.\d+/.exec(this.source.slice(this.pos, this.end));
      if (number) { this.pos += number[0].length; value = node(number[0].replace(/,/g, "{,}"), { number: true }, { numeric: true }); }
    } else if (this.source.slice(this.pos, this.pos + 3) === "...") {
      this.pos += 3; value = node("\\ldots");
    } else if (c === "∞") {
      this.pos++; value = node("\\infty", { symbol: true });
    } else if (c === "Σ" || c === "∑") {
      this.pos++; word = "Sum"; operator = true; value = node("\\sum");
    } else {
      var id = /^(?:Add-Effect|Del-Effect)(?![A-Za-z\d_-])|^[A-Za-z]+|^[α-ωΑ-Ω]/.exec(this.source.slice(this.pos, this.end));
      if (!id) return null;
      word = id[0];
      if (/\d/.test(this.source[this.pos + word.length] || "")) return null;
      if (greek[word]) value = node(greek[word], { greek: true });
      else if (/^(?:inf|infinity)$/.test(word)) value = node("\\infty", { symbol: true });
      else if (/^(?:O|Theta)$/.test(word) && this.source[this.pos + word.length] === "(") {
        value = node(word === "O" ? "O" : "\\Theta", { bigO: true }); fn = true;
      } else if (/^(?:Sum|sum)$/.test(word)) {
        value = node("\\sum"); operator = true;
      } else if (functions.test(word)) {
        value = node(/^(?:log|ln|exp|min|max)$/.test(word) ? "\\" + word : "\\operatorname{" + word + "}"); fn = true;
      } else if (/^[A-Za-z]$/.test(word)) value = node(word, {
        lower: /^[a-z]$/.test(word), scalar: /^[DNTWPQ]$/.test(word),
        nodeLabel: /^[A-Z]$/.test(word) && !/^[DNTWPQ]$/.test(word)
      });
      else if (/^(?:LB|UB)$/.test(word)) value = node("\\mathrm{" + word + "}");
      else if (this.mode !== "top" && products.test(word)) value = node(word, { lower: true });
      else if (this.mode === "script" || this.mode === "arg") {
        value = node(/^[a-z]{2,3}$/.test(word) && this.mode === "script" ? word : "\\mathrm{" + word + "}");
      } else return null;
      this.pos += word.length;
    }
    if (!value) { this.pos = start; return null; }
    var sub = "", sup = "", suffixEnd = this.pos;
    for (var n = 0; n < 2; n++) {
      var saved = this.pos; this.space(); var mark = this.source[this.pos];
      if (mark !== "_" && mark !== "^") { this.pos = saved; break; }
      this.pos++;
      var script = this.script();
      if (!script || (mark === "_" ? sub : sup)) { this.pos = start; return null; }
      if (mark === "_") sub = body(script); else sup = body(script);
      value.flags[mark === "_" ? "subscript" : "power"] = true; suffixEnd = this.pos;
    }
    this.pos = suffixEnd;
    if (/^[hfg]$/.test(word) && this.source[this.pos] === "*" && !sup && !/[A-Za-z\d]/.test(this.source[this.pos + 1] || "")) {
      sup = "*"; value.flags.power = true; this.pos++;
    }
    if (/^[hfg]$/.test(word) && this.source[this.pos] === "'" && !sup) {
      sup = "\\prime"; value.flags.power = true; this.pos++;
    }
    value.tex += (sub ? "_{" + sub + "}" : "") + (sup ? "^{" + sup + "}" : "");
    if (sub || sup) value.body = undefined;
    var callStart = this.pos;
    if (fn || operator) this.space();
    if ((fn || operator || callLetters.test(word) || sub) && (this.source[this.pos] === "(" || (operator && this.source[this.pos] === "["))) {
      var argument = this.group(fn && !value.flags.bigO && !operator ? "arg" : "inner");
      if (!argument) { this.pos = start; return null; }
      if (word === "sqrt") value.tex = "\\sqrt{" + body(argument) + "}";
      else if (word === "abs") value.tex = "\\left|" + body(argument) + "\\right|";
      else value.tex += argument.tex;
      value.flags = flags(value, argument, value.flags.bigO ? "bigO" : "function");
    } else if (operator && word !== "sum") {
      this.space();
      var sumArg = this.unary();
      if (sumArg && (sumArg.flags.lower || sumArg.flags.power || sumArg.flags.subscript || sumArg.flags.function)) {
        value.tex += " " + sumArg.tex; value.flags = flags(value, sumArg, "function");
      } else {
        this.pos = callStart;
        if (!sub && !sup) { this.pos = start; return null; }
      }
    } else if (fn && /^(?:log|ln)$/.test(word)) {
      var arg = this.unary();
      if (!arg) { this.pos = start; return null; }
      value.tex += " " + arg.tex; value.flags = flags(value, arg, "function");
    } else {
      this.pos = callStart;
      if (operator && !sub && !sup) { this.pos = start; return null; }
      if (fn && !value.flags.bigO && !sub && !/^(?:argmax|argmin)$/.test(word)) { this.pos = start; return null; }
    }
    // Factorials are only unambiguous when followed by an arithmetic relation;
    // a prose exclamation after d^2 or 2,187 must not become a factorial.
    if (value.numeric && !sup && /^!\s*(?:=|[+*/])/.test(this.source.slice(this.pos, this.end))) {
      this.pos++; value.tex += "!"; value.flags.power = true;
    }
    return value;
  };
  Parser.prototype.unary = function () {
    this.space();
    var start = this.pos, sign = this.source[this.pos];
    if (sign === "+" || sign === "-") {
      this.pos++; var next = this.unary();
      if (next) return node(sign + next.tex, next.flags);
      this.pos = start; return null;
    }
    return this.primary();
  };
  Parser.prototype.product = function () {
    var left = this.unary(); if (!left) return null;
    for (var i = 0; i < 80; i++) {
      var saved = this.pos; this.space(); var c = this.source[this.pos];
      var explicit = /[*/×·]/.test(c || "") || (c === "." && this.source[this.pos + 1] === "(");
      var implicit = !explicit && this.pos < this.end &&
        (this.pos === saved || this.mode !== "top") &&
        (/[A-Za-zα-ωΑ-ΩΣ∑(\d]/.test(c || "") || (this.mode !== "top" && this.source.slice(this.pos, this.pos + 3) === "..."));
      if (implicit && c === "(" && (/^[A-Z]$/.test(left.tex) ||
          (left.numeric && /^\(\s*[A-Z]\s*\)/.test(this.source.slice(this.pos, this.end))))) implicit = false;
      if (implicit && /^in\b/.test(this.source.slice(this.pos, this.end))) implicit = false;
      if (!explicit && !implicit) { this.pos = saved; break; }
      if (explicit) this.pos++;
      var right = this.unary();
      if (!right) { this.pos = saved; break; }
      if (c === "/") left = node("\\frac{" + body(left) + "}{" + body(right) + "}", flags(left, right, "fraction"));
      else left = node(left.tex + (explicit ? c === "×" ? " \\times " : " \\cdot " : "\\," ) + right.tex,
        flags(left, right, explicit ? "multiply" : left.numeric && right.flags.lower ? "coefficient" : null));
    }
    return left;
  };
  Parser.prototype.additive = function () {
    var left = this.product(); if (!left) return null;
    for (var i = 0; i < 80; i++) {
      var saved = this.pos; this.space(); var c = this.source[this.pos];
      if ((c !== "+" && c !== "-" && c !== "±" && c !== "∩" && c !== "∪") ||
          this.source.slice(this.pos, this.pos + 2) === "->") { this.pos = saved; break; }
      this.pos++; var right = this.product();
      if (!right) { this.pos = saved; break; }
      var op = { "±": "\\pm", "∩": "\\cap", "∪": "\\cup" }[c] || c;
      left = node(left.tex + " " + op + " " + right.tex, flags(left, right, c === "∩" || c === "∪" ? "set" : "arithmetic"));
    }
    return left;
  };
  Parser.prototype.expression = function () {
    var left = this.additive(); if (!left) return null;
    var operators = { "<=": "\\le", ">=": "\\ge", "!=": "\\ne", "≤": "\\le", "≥": "\\ge", "≠": "\\ne", "≈": "\\approx", "∝": "\\propto", "∈": "\\in", "∉": "\\notin", "=": "=", "<": "<", ">": ">", "->": "\\to", "=>": "\\Rightarrow", "→": "\\to", "⇒": "\\Rightarrow", "in": "\\in" };
    for (var i = 0; i < 40; i++) {
      var saved = this.pos; this.space();
      var match = /^(?:<=|>=|!=|->|=>|[≤≥≠≈∝∈∉=<>→⇒]|in\b)/.exec(this.source.slice(this.pos, this.end));
      if (!match || this.source.slice(this.pos, this.pos + 2) === "==") { this.pos = saved; break; }
      this.pos += match[0].length;
      var right = this.additive();
      if (!right) { this.pos = saved; break; }
      var arrow = /^(?:->|=>|→|⇒)$/.test(match[0]);
      if (arrow && /^[A-Z]$/.test(right.tex) && !right.flags.power && !right.flags.subscript) { this.pos = saved; break; }
      left = node(left.tex + " " + operators[match[0]] + " " + right.tex, flags(left, right, arrow ? "arrow" : "relation"));
    }
    return left;
  };

  function clearMath(value, raw) {
    var f = value.flags;
    if (f.power || f.subscript || f.bigO || f.function || f.set) return true;
    if (f.relation && (!f.nodeLabel || f.greek)) return true;
    if (f.arrow && (f.greek || (!f.nodeLabel && (f.symbol || (f.scalar && f.number))))) return true;
    if (f.arithmetic && f.greek && /[\d()]/.test(raw)) return true;
    if (f.coefficient && !/^\(?\s*\d+(?:\.\d+)?[mst]\s*\)?$/.test(raw)) return true;
    if (f.multiply && (f.lower || /[×·]/.test(raw))) return true;
    // A/B can be a multiple-choice answer. A numeric slash can be a score,
    // date, or answer list. Standalone fractions need algebra or grouping.
    if (f.fraction && (f.greek || /[()]/.test(raw) || /^\s*D\s*\//.test(raw) || /^\s*a\s*\/\s*b\s*$/.test(raw))) return true;
    return false;
  }
  function stateArrow(source, pos, end) {
    var arrow = /^(?:->|=>|→|⇒)/.exec(source.slice(pos, end));
    if (!arrow) return null;
    var left = /(?:^|[^A-Za-z\d_])([A-Z](?:[a-z]|\d+)?|\d{1,3})\s*$/.exec(source.slice(0, pos));
    var right = /^\s*([A-Z](?:[a-z]|\d+)?|\d{1,3})(?![A-Za-z\d_])/.exec(source.slice(pos + arrow[0].length, end));
    if (!left || !right || /^R\d+$/.test(left[1]) || /^R\d+$/.test(right[1])) return null;
    return { end: pos + arrow[0].length, tex: /^(?:=>|⇒)$/.test(arrow[0]) ? "\\Rightarrow" : "\\to" };
  }
  function findMath(source) {
    var protectedParts = protectedRanges(source), spans = [], rangeIndex = 0;
    for (var i = 0; i < source.length;) {
      while (rangeIndex < protectedParts.length && protectedParts[rangeIndex][1] <= i) rangeIndex++;
      var range = protectedParts[rangeIndex];
      if (range && range[0] <= i) { i = range[1]; continue; }
      var end = range ? range[0] : source.length, c = source[i];
      if (/[A-Za-zα-ωΑ-ΩΣ∑∞\d(.|+-]/.test(c) && !/[A-Za-z\d_^.*/+-]/.test(source[i - 1] || "") &&
          !(/[+-]/.test(c) && /\s/.test(source[i + 1] || ""))) {
        var parser = new Parser(source, i, end), value = parser.expression();
        if (value && parser.pos > i && clearMath(value, source.slice(i, parser.pos)) &&
            !/[A-Za-z\d_^]/.test(source[parser.pos] || "")) {
          spans.push({ start: i, end: parser.pos, tex: value.tex }); i = parser.pos; continue;
        }
      }
      var arrow = stateArrow(source, i, end);
      if (arrow) { spans.push({ start: i, end: arrow.end, tex: arrow.tex }); i = arrow.end; }
      else i++;
    }
    return spans;
  }

  var cache = new Map();
  function typeset(source, tex, label) {
    var rendered=root.katex.renderToString(tex, {
      throwOnError: false, output: "html", displayMode: false, trust: false,
      strict: "ignore", maxExpand: 1000, maxSize: 10
    });
    if(typeof rendered!=="string" || /katex-error/.test(rendered))throw Error("Unrenderable expression");
    return '<span class="rt-math" role="math" aria-label="'+escape(label)+'" data-rt-source="'+escape(source)+'" data-rt-tex="'+escape(tex)+'">'+rendered+"</span>";
  }
  function automatic(original) {
    var normal=normalise(original),cursor=0,result="";
    findMath(normal.source).forEach(function(span){
      var start=normal.starts[span.start],end=normal.ends[span.end-1];
      result+=textHTML(original.slice(cursor,start))+typeset(original.slice(start,end),span.tex,normal.source.slice(span.start,span.end));
      cursor=end;
    });
    return result+textHTML(original.slice(cursor));
  }
  function html(input, opts) {
    var original = "", fallback = "";
    try {
      original = input == null ? "" : String(input); fallback = textHTML(original);
      if ((opts && opts.literal) || !root.katex || typeof root.katex.renderToString !== "function") return fallback;
      if (cache.has(original)) return cache.get(original);
      var markup=/(?<![\\\x60])\x60([^\x60\r\n]+)\x60(?!\x60)|(?<![\\$])\$((?:\\.|[^$\\\r\n])+)\$(?!\$)/g;
      var result="",cursor=0,m;
      while((m=markup.exec(original))){
        result+=automatic(original.slice(cursor,m.index));
        result+=m[1]!==undefined?"<code>"+textHTML(m[1])+"</code>":typeset(m[2],m[2],m[2]);
        cursor=markup.lastIndex;
      }
      result+=automatic(original.slice(cursor));
      if (cache.size >= 600) cache.delete(cache.keys().next().value);
      cache.set(original, result); return result;
    } catch (_) { return fallback; }
  }
  root.RichText = {
    html: html,
    plain: function (text) { return text; },
    css: ".rt-math{color:inherit;white-space:nowrap}.rt-math .katex{color:inherit;font-size:1.05em}.rt-math .katex-html{color:inherit}.rt-math svg{color:inherit}"
  };
})(typeof window !== "undefined" ? window : globalThis);
