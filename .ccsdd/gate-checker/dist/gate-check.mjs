#!/usr/bin/env node
import { createRequire as __cjsRequire } from "node:module";
const require = __cjsRequire(import.meta.url);
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});
var __commonJS = (cb, mod) => function __require2() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/yaml/dist/nodes/identity.js
var require_identity = __commonJS({
  "node_modules/yaml/dist/nodes/identity.js"(exports) {
    "use strict";
    var ALIAS2 = /* @__PURE__ */ Symbol.for("yaml.alias");
    var DOC = /* @__PURE__ */ Symbol.for("yaml.document");
    var MAP = /* @__PURE__ */ Symbol.for("yaml.map");
    var PAIR = /* @__PURE__ */ Symbol.for("yaml.pair");
    var SCALAR = /* @__PURE__ */ Symbol.for("yaml.scalar");
    var SEQ = /* @__PURE__ */ Symbol.for("yaml.seq");
    var NODE_TYPE = /* @__PURE__ */ Symbol.for("yaml.node.type");
    var isAlias = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === ALIAS2;
    var isDocument = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === DOC;
    var isMap2 = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === MAP;
    var isPair = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === PAIR;
    var isScalar3 = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === SCALAR;
    var isSeq2 = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === SEQ;
    function isCollection(node) {
      if (node && typeof node === "object")
        switch (node[NODE_TYPE]) {
          case MAP:
          case SEQ:
            return true;
        }
      return false;
    }
    function isNode(node) {
      if (node && typeof node === "object")
        switch (node[NODE_TYPE]) {
          case ALIAS2:
          case MAP:
          case SCALAR:
          case SEQ:
            return true;
        }
      return false;
    }
    var hasAnchor = (node) => (isScalar3(node) || isCollection(node)) && !!node.anchor;
    exports.ALIAS = ALIAS2;
    exports.DOC = DOC;
    exports.MAP = MAP;
    exports.NODE_TYPE = NODE_TYPE;
    exports.PAIR = PAIR;
    exports.SCALAR = SCALAR;
    exports.SEQ = SEQ;
    exports.hasAnchor = hasAnchor;
    exports.isAlias = isAlias;
    exports.isCollection = isCollection;
    exports.isDocument = isDocument;
    exports.isMap = isMap2;
    exports.isNode = isNode;
    exports.isPair = isPair;
    exports.isScalar = isScalar3;
    exports.isSeq = isSeq2;
  }
});

// node_modules/yaml/dist/visit.js
var require_visit = __commonJS({
  "node_modules/yaml/dist/visit.js"(exports) {
    "use strict";
    var identity = require_identity();
    var BREAK = /* @__PURE__ */ Symbol("break visit");
    var SKIP = /* @__PURE__ */ Symbol("skip children");
    var REMOVE = /* @__PURE__ */ Symbol("remove node");
    function visit(node, visitor) {
      const visitor_ = initVisitor(visitor);
      if (identity.isDocument(node)) {
        const cd = visit_(null, node.contents, visitor_, Object.freeze([node]));
        if (cd === REMOVE)
          node.contents = null;
      } else
        visit_(null, node, visitor_, Object.freeze([]));
    }
    visit.BREAK = BREAK;
    visit.SKIP = SKIP;
    visit.REMOVE = REMOVE;
    function visit_(key, node, visitor, path) {
      const ctrl = callVisitor(key, node, visitor, path);
      if (identity.isNode(ctrl) || identity.isPair(ctrl)) {
        replaceNode(key, path, ctrl);
        return visit_(key, ctrl, visitor, path);
      }
      if (typeof ctrl !== "symbol") {
        if (identity.isCollection(node)) {
          path = Object.freeze(path.concat(node));
          for (let i = 0; i < node.items.length; ++i) {
            const ci = visit_(i, node.items[i], visitor, path);
            if (typeof ci === "number")
              i = ci - 1;
            else if (ci === BREAK)
              return BREAK;
            else if (ci === REMOVE) {
              node.items.splice(i, 1);
              i -= 1;
            }
          }
        } else if (identity.isPair(node)) {
          path = Object.freeze(path.concat(node));
          const ck = visit_("key", node.key, visitor, path);
          if (ck === BREAK)
            return BREAK;
          else if (ck === REMOVE)
            node.key = null;
          const cv = visit_("value", node.value, visitor, path);
          if (cv === BREAK)
            return BREAK;
          else if (cv === REMOVE)
            node.value = null;
        }
      }
      return ctrl;
    }
    async function visitAsync(node, visitor) {
      const visitor_ = initVisitor(visitor);
      if (identity.isDocument(node)) {
        const cd = await visitAsync_(null, node.contents, visitor_, Object.freeze([node]));
        if (cd === REMOVE)
          node.contents = null;
      } else
        await visitAsync_(null, node, visitor_, Object.freeze([]));
    }
    visitAsync.BREAK = BREAK;
    visitAsync.SKIP = SKIP;
    visitAsync.REMOVE = REMOVE;
    async function visitAsync_(key, node, visitor, path) {
      const ctrl = await callVisitor(key, node, visitor, path);
      if (identity.isNode(ctrl) || identity.isPair(ctrl)) {
        replaceNode(key, path, ctrl);
        return visitAsync_(key, ctrl, visitor, path);
      }
      if (typeof ctrl !== "symbol") {
        if (identity.isCollection(node)) {
          path = Object.freeze(path.concat(node));
          for (let i = 0; i < node.items.length; ++i) {
            const ci = await visitAsync_(i, node.items[i], visitor, path);
            if (typeof ci === "number")
              i = ci - 1;
            else if (ci === BREAK)
              return BREAK;
            else if (ci === REMOVE) {
              node.items.splice(i, 1);
              i -= 1;
            }
          }
        } else if (identity.isPair(node)) {
          path = Object.freeze(path.concat(node));
          const ck = await visitAsync_("key", node.key, visitor, path);
          if (ck === BREAK)
            return BREAK;
          else if (ck === REMOVE)
            node.key = null;
          const cv = await visitAsync_("value", node.value, visitor, path);
          if (cv === BREAK)
            return BREAK;
          else if (cv === REMOVE)
            node.value = null;
        }
      }
      return ctrl;
    }
    function initVisitor(visitor) {
      if (typeof visitor === "object" && (visitor.Collection || visitor.Node || visitor.Value)) {
        return Object.assign({
          Alias: visitor.Node,
          Map: visitor.Node,
          Scalar: visitor.Node,
          Seq: visitor.Node
        }, visitor.Value && {
          Map: visitor.Value,
          Scalar: visitor.Value,
          Seq: visitor.Value
        }, visitor.Collection && {
          Map: visitor.Collection,
          Seq: visitor.Collection
        }, visitor);
      }
      return visitor;
    }
    function callVisitor(key, node, visitor, path) {
      if (typeof visitor === "function")
        return visitor(key, node, path);
      if (identity.isMap(node))
        return visitor.Map?.(key, node, path);
      if (identity.isSeq(node))
        return visitor.Seq?.(key, node, path);
      if (identity.isPair(node))
        return visitor.Pair?.(key, node, path);
      if (identity.isScalar(node))
        return visitor.Scalar?.(key, node, path);
      if (identity.isAlias(node))
        return visitor.Alias?.(key, node, path);
      return void 0;
    }
    function replaceNode(key, path, node) {
      const parent = path[path.length - 1];
      if (identity.isCollection(parent)) {
        parent.items[key] = node;
      } else if (identity.isPair(parent)) {
        if (key === "key")
          parent.key = node;
        else
          parent.value = node;
      } else if (identity.isDocument(parent)) {
        parent.contents = node;
      } else {
        const pt = identity.isAlias(parent) ? "alias" : "scalar";
        throw new Error(`Cannot replace node with ${pt} parent`);
      }
    }
    exports.visit = visit;
    exports.visitAsync = visitAsync;
  }
});

// node_modules/yaml/dist/doc/directives.js
var require_directives = __commonJS({
  "node_modules/yaml/dist/doc/directives.js"(exports) {
    "use strict";
    var identity = require_identity();
    var visit = require_visit();
    var escapeChars = {
      "!": "%21",
      ",": "%2C",
      "[": "%5B",
      "]": "%5D",
      "{": "%7B",
      "}": "%7D"
    };
    var escapeTagName = (tn) => tn.replace(/[!,[\]{}]/g, (ch) => escapeChars[ch]);
    var Directives = class _Directives {
      constructor(yaml, tags) {
        this.docStart = null;
        this.docEnd = false;
        this.yaml = Object.assign({}, _Directives.defaultYaml, yaml);
        this.tags = Object.assign({}, _Directives.defaultTags, tags);
      }
      clone() {
        const copy = new _Directives(this.yaml, this.tags);
        copy.docStart = this.docStart;
        return copy;
      }
      /**
       * During parsing, get a Directives instance for the current document and
       * update the stream state according to the current version's spec.
       */
      atDocument() {
        const res = new _Directives(this.yaml, this.tags);
        switch (this.yaml.version) {
          case "1.1":
            this.atNextDocument = true;
            break;
          case "1.2":
            this.atNextDocument = false;
            this.yaml = {
              explicit: _Directives.defaultYaml.explicit,
              version: "1.2"
            };
            this.tags = Object.assign({}, _Directives.defaultTags);
            break;
        }
        return res;
      }
      /**
       * @param onError - May be called even if the action was successful
       * @returns `true` on success
       */
      add(line, onError) {
        if (this.atNextDocument) {
          this.yaml = { explicit: _Directives.defaultYaml.explicit, version: "1.1" };
          this.tags = Object.assign({}, _Directives.defaultTags);
          this.atNextDocument = false;
        }
        const parts = line.trim().split(/[ \t]+/);
        const name = parts.shift();
        switch (name) {
          case "%TAG": {
            if (parts.length !== 2) {
              onError(0, "%TAG directive should contain exactly two parts");
              if (parts.length < 2)
                return false;
            }
            const [handle, prefix] = parts;
            this.tags[handle] = prefix;
            return true;
          }
          case "%YAML": {
            this.yaml.explicit = true;
            if (parts.length !== 1) {
              onError(0, "%YAML directive should contain exactly one part");
              return false;
            }
            const [version] = parts;
            if (version === "1.1" || version === "1.2") {
              this.yaml.version = version;
              return true;
            } else {
              const isValid = /^\d+\.\d+$/.test(version);
              onError(6, `Unsupported YAML version ${version}`, isValid);
              return false;
            }
          }
          default:
            onError(0, `Unknown directive ${name}`, true);
            return false;
        }
      }
      /**
       * Resolves a tag, matching handles to those defined in %TAG directives.
       *
       * @returns Resolved tag, which may also be the non-specific tag `'!'` or a
       *   `'!local'` tag, or `null` if unresolvable.
       */
      tagName(source, onError) {
        if (source === "!")
          return "!";
        if (source[0] !== "!") {
          onError(`Not a valid tag: ${source}`);
          return null;
        }
        if (source[1] === "<") {
          const verbatim = source.slice(2, -1);
          if (verbatim === "!" || verbatim === "!!") {
            onError(`Verbatim tags aren't resolved, so ${source} is invalid.`);
            return null;
          }
          if (source[source.length - 1] !== ">")
            onError("Verbatim tags must end with a >");
          return verbatim;
        }
        const [, handle, suffix] = source.match(/^(.*!)([^!]*)$/s);
        if (!suffix)
          onError(`The ${source} tag has no suffix`);
        const prefix = this.tags[handle];
        if (prefix) {
          try {
            return prefix + decodeURIComponent(suffix);
          } catch (error) {
            onError(String(error));
            return null;
          }
        }
        if (handle === "!")
          return source;
        onError(`Could not resolve tag: ${source}`);
        return null;
      }
      /**
       * Given a fully resolved tag, returns its printable string form,
       * taking into account current tag prefixes and defaults.
       */
      tagString(tag) {
        for (const [handle, prefix] of Object.entries(this.tags)) {
          if (tag.startsWith(prefix))
            return handle + escapeTagName(tag.substring(prefix.length));
        }
        return tag[0] === "!" ? tag : `!<${tag}>`;
      }
      toString(doc) {
        const lines = this.yaml.explicit ? [`%YAML ${this.yaml.version || "1.2"}`] : [];
        const tagEntries = Object.entries(this.tags);
        let tagNames;
        if (doc && tagEntries.length > 0 && identity.isNode(doc.contents)) {
          const tags = {};
          visit.visit(doc.contents, (_key, node) => {
            if (identity.isNode(node) && node.tag)
              tags[node.tag] = true;
          });
          tagNames = Object.keys(tags);
        } else
          tagNames = [];
        for (const [handle, prefix] of tagEntries) {
          if (handle === "!!" && prefix === "tag:yaml.org,2002:")
            continue;
          if (!doc || tagNames.some((tn) => tn.startsWith(prefix)))
            lines.push(`%TAG ${handle} ${prefix}`);
        }
        return lines.join("\n");
      }
    };
    Directives.defaultYaml = { explicit: false, version: "1.2" };
    Directives.defaultTags = { "!!": "tag:yaml.org,2002:" };
    exports.Directives = Directives;
  }
});

// node_modules/yaml/dist/doc/anchors.js
var require_anchors = __commonJS({
  "node_modules/yaml/dist/doc/anchors.js"(exports) {
    "use strict";
    var identity = require_identity();
    var visit = require_visit();
    function anchorIsValid(anchor) {
      if (/[\x00-\x19\s,[\]{}]/.test(anchor)) {
        const sa = JSON.stringify(anchor);
        const msg = `Anchor must not contain whitespace or control characters: ${sa}`;
        throw new Error(msg);
      }
      return true;
    }
    function anchorNames(root) {
      const anchors = /* @__PURE__ */ new Set();
      visit.visit(root, {
        Value(_key, node) {
          if (node.anchor)
            anchors.add(node.anchor);
        }
      });
      return anchors;
    }
    function findNewAnchor(prefix, exclude) {
      for (let i = 1; true; ++i) {
        const name = `${prefix}${i}`;
        if (!exclude.has(name))
          return name;
      }
    }
    function createNodeAnchors(doc, prefix) {
      const aliasObjects = [];
      const sourceObjects = /* @__PURE__ */ new Map();
      let prevAnchors = null;
      return {
        onAnchor: (source) => {
          aliasObjects.push(source);
          prevAnchors ?? (prevAnchors = anchorNames(doc));
          const anchor = findNewAnchor(prefix, prevAnchors);
          prevAnchors.add(anchor);
          return anchor;
        },
        /**
         * With circular references, the source node is only resolved after all
         * of its child nodes are. This is why anchors are set only after all of
         * the nodes have been created.
         */
        setAnchors: () => {
          for (const source of aliasObjects) {
            const ref = sourceObjects.get(source);
            if (typeof ref === "object" && ref.anchor && (identity.isScalar(ref.node) || identity.isCollection(ref.node))) {
              ref.node.anchor = ref.anchor;
            } else {
              const error = new Error("Failed to resolve repeated object (this should not happen)");
              error.source = source;
              throw error;
            }
          }
        },
        sourceObjects
      };
    }
    exports.anchorIsValid = anchorIsValid;
    exports.anchorNames = anchorNames;
    exports.createNodeAnchors = createNodeAnchors;
    exports.findNewAnchor = findNewAnchor;
  }
});

// node_modules/yaml/dist/doc/applyReviver.js
var require_applyReviver = __commonJS({
  "node_modules/yaml/dist/doc/applyReviver.js"(exports) {
    "use strict";
    function applyReviver(reviver, obj, key, val) {
      if (val && typeof val === "object") {
        if (Array.isArray(val)) {
          for (let i = 0, len = val.length; i < len; ++i) {
            const v0 = val[i];
            const v1 = applyReviver(reviver, val, String(i), v0);
            if (v1 === void 0)
              delete val[i];
            else if (v1 !== v0)
              val[i] = v1;
          }
        } else if (val instanceof Map) {
          for (const k of Array.from(val.keys())) {
            const v0 = val.get(k);
            const v1 = applyReviver(reviver, val, k, v0);
            if (v1 === void 0)
              val.delete(k);
            else if (v1 !== v0)
              val.set(k, v1);
          }
        } else if (val instanceof Set) {
          for (const v0 of Array.from(val)) {
            const v1 = applyReviver(reviver, val, v0, v0);
            if (v1 === void 0)
              val.delete(v0);
            else if (v1 !== v0) {
              val.delete(v0);
              val.add(v1);
            }
          }
        } else {
          for (const [k, v0] of Object.entries(val)) {
            const v1 = applyReviver(reviver, val, k, v0);
            if (v1 === void 0)
              delete val[k];
            else if (v1 !== v0)
              val[k] = v1;
          }
        }
      }
      return reviver.call(obj, key, val);
    }
    exports.applyReviver = applyReviver;
  }
});

// node_modules/yaml/dist/nodes/toJS.js
var require_toJS = __commonJS({
  "node_modules/yaml/dist/nodes/toJS.js"(exports) {
    "use strict";
    var identity = require_identity();
    function toJS(value, arg, ctx) {
      if (Array.isArray(value))
        return value.map((v, i) => toJS(v, String(i), ctx));
      if (value && typeof value.toJSON === "function") {
        if (!ctx || !identity.hasAnchor(value))
          return value.toJSON(arg, ctx);
        const data = { aliasCount: 0, count: 1, res: void 0 };
        ctx.anchors.set(value, data);
        ctx.onCreate = (res2) => {
          data.res = res2;
          delete ctx.onCreate;
        };
        const res = value.toJSON(arg, ctx);
        if (ctx.onCreate)
          ctx.onCreate(res);
        return res;
      }
      if (typeof value === "bigint" && !ctx?.keep)
        return Number(value);
      return value;
    }
    exports.toJS = toJS;
  }
});

// node_modules/yaml/dist/nodes/Node.js
var require_Node = __commonJS({
  "node_modules/yaml/dist/nodes/Node.js"(exports) {
    "use strict";
    var applyReviver = require_applyReviver();
    var identity = require_identity();
    var toJS = require_toJS();
    var NodeBase = class {
      constructor(type) {
        Object.defineProperty(this, identity.NODE_TYPE, { value: type });
      }
      /** Create a copy of this node.  */
      clone() {
        const copy = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
        if (this.range)
          copy.range = this.range.slice();
        return copy;
      }
      /** A plain JavaScript representation of this node. */
      toJS(doc, { mapAsMap, maxAliasCount, onAnchor, reviver } = {}) {
        if (!identity.isDocument(doc))
          throw new TypeError("A document argument is required");
        const ctx = {
          anchors: /* @__PURE__ */ new Map(),
          doc,
          keep: true,
          mapAsMap: mapAsMap === true,
          mapKeyWarned: false,
          maxAliasCount: typeof maxAliasCount === "number" ? maxAliasCount : 100
        };
        const res = toJS.toJS(this, "", ctx);
        if (typeof onAnchor === "function")
          for (const { count, res: res2 } of ctx.anchors.values())
            onAnchor(res2, count);
        return typeof reviver === "function" ? applyReviver.applyReviver(reviver, { "": res }, "", res) : res;
      }
    };
    exports.NodeBase = NodeBase;
  }
});

// node_modules/yaml/dist/nodes/Alias.js
var require_Alias = __commonJS({
  "node_modules/yaml/dist/nodes/Alias.js"(exports) {
    "use strict";
    var anchors = require_anchors();
    var visit = require_visit();
    var identity = require_identity();
    var Node = require_Node();
    var toJS = require_toJS();
    var Alias = class extends Node.NodeBase {
      constructor(source) {
        super(identity.ALIAS);
        this.source = source;
        Object.defineProperty(this, "tag", {
          set() {
            throw new Error("Alias nodes cannot have tags");
          }
        });
      }
      /**
       * Resolve the value of this alias within `doc`, finding the last
       * instance of the `source` anchor before this node.
       */
      resolve(doc, ctx) {
        if (ctx?.maxAliasCount === 0)
          throw new ReferenceError("Alias resolution is disabled");
        let nodes;
        if (ctx?.aliasResolveCache) {
          nodes = ctx.aliasResolveCache;
        } else {
          nodes = [];
          visit.visit(doc, {
            Node: (_key, node) => {
              if (identity.isAlias(node) || identity.hasAnchor(node))
                nodes.push(node);
            }
          });
          if (ctx)
            ctx.aliasResolveCache = nodes;
        }
        let found = void 0;
        for (const node of nodes) {
          if (node === this)
            break;
          if (node.anchor === this.source)
            found = node;
        }
        if (found && ctx) {
          const { anchors: anchors2, doc: doc2, maxAliasCount } = ctx;
          let data = anchors2.get(found);
          if (!data) {
            toJS.toJS(found, null, ctx);
            data = anchors2.get(found);
          }
          if (data?.res === void 0) {
            const msg = "This should not happen: Alias anchor was not resolved?";
            throw new ReferenceError(msg);
          }
          if (maxAliasCount >= 0) {
            data.count += 1;
            if (data.aliasCount === 0)
              data.aliasCount = getAliasCount(doc2, found, anchors2);
            if (data.count * data.aliasCount > maxAliasCount) {
              const msg = "Excessive alias count indicates a resource exhaustion attack";
              throw new ReferenceError(msg);
            }
          }
        }
        return found;
      }
      toJSON(_arg, ctx) {
        if (!ctx)
          return { source: this.source };
        const source = this.resolve(ctx.doc, ctx);
        if (!source) {
          const msg = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
          throw new ReferenceError(msg);
        }
        return ctx.anchors.get(source).res;
      }
      toString(ctx, _onComment, _onChompKeep) {
        const src = `*${this.source}`;
        if (ctx) {
          anchors.anchorIsValid(this.source);
          if (ctx.options.verifyAliasOrder && !ctx.anchors.has(this.source)) {
            const msg = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
            throw new Error(msg);
          }
          if (ctx.implicitKey)
            return `${src} `;
        }
        return src;
      }
    };
    function getAliasCount(doc, node, anchors2) {
      if (identity.isAlias(node)) {
        const source = node.resolve(doc);
        const anchor = anchors2 && source && anchors2.get(source);
        return anchor ? anchor.count * anchor.aliasCount : 0;
      } else if (identity.isCollection(node)) {
        let count = 0;
        for (const item of node.items) {
          const c = getAliasCount(doc, item, anchors2);
          if (c > count)
            count = c;
        }
        return count;
      } else if (identity.isPair(node)) {
        const kc = getAliasCount(doc, node.key, anchors2);
        const vc = getAliasCount(doc, node.value, anchors2);
        return Math.max(kc, vc);
      }
      return 1;
    }
    exports.Alias = Alias;
  }
});

// node_modules/yaml/dist/nodes/Scalar.js
var require_Scalar = __commonJS({
  "node_modules/yaml/dist/nodes/Scalar.js"(exports) {
    "use strict";
    var identity = require_identity();
    var Node = require_Node();
    var toJS = require_toJS();
    var isScalarValue = (value) => !value || typeof value !== "function" && typeof value !== "object";
    var Scalar2 = class extends Node.NodeBase {
      constructor(value) {
        super(identity.SCALAR);
        this.value = value;
      }
      toJSON(arg, ctx) {
        return ctx?.keep ? this.value : toJS.toJS(this.value, arg, ctx);
      }
      toString() {
        return String(this.value);
      }
    };
    Scalar2.BLOCK_FOLDED = "BLOCK_FOLDED";
    Scalar2.BLOCK_LITERAL = "BLOCK_LITERAL";
    Scalar2.PLAIN = "PLAIN";
    Scalar2.QUOTE_DOUBLE = "QUOTE_DOUBLE";
    Scalar2.QUOTE_SINGLE = "QUOTE_SINGLE";
    exports.Scalar = Scalar2;
    exports.isScalarValue = isScalarValue;
  }
});

// node_modules/yaml/dist/doc/createNode.js
var require_createNode = __commonJS({
  "node_modules/yaml/dist/doc/createNode.js"(exports) {
    "use strict";
    var Alias = require_Alias();
    var identity = require_identity();
    var Scalar2 = require_Scalar();
    var defaultTagPrefix = "tag:yaml.org,2002:";
    function findTagObject(value, tagName, tags) {
      if (tagName) {
        const match = tags.filter((t) => t.tag === tagName);
        const tagObj = match.find((t) => !t.format) ?? match[0];
        if (!tagObj)
          throw new Error(`Tag ${tagName} not found`);
        return tagObj;
      }
      return tags.find((t) => t.identify?.(value) && !t.format);
    }
    function createNode(value, tagName, ctx) {
      if (identity.isDocument(value))
        value = value.contents;
      if (identity.isNode(value))
        return value;
      if (identity.isPair(value)) {
        const map = ctx.schema[identity.MAP].createNode?.(ctx.schema, null, ctx);
        map.items.push(value);
        return map;
      }
      if (value instanceof String || value instanceof Number || value instanceof Boolean || typeof BigInt !== "undefined" && value instanceof BigInt) {
        value = value.valueOf();
      }
      const { aliasDuplicateObjects, onAnchor, onTagObj, schema, sourceObjects } = ctx;
      let ref = void 0;
      if (aliasDuplicateObjects && value && typeof value === "object") {
        ref = sourceObjects.get(value);
        if (ref) {
          ref.anchor ?? (ref.anchor = onAnchor(value));
          return new Alias.Alias(ref.anchor);
        } else {
          ref = { anchor: null, node: null };
          sourceObjects.set(value, ref);
        }
      }
      if (tagName?.startsWith("!!"))
        tagName = defaultTagPrefix + tagName.slice(2);
      let tagObj = findTagObject(value, tagName, schema.tags);
      if (!tagObj) {
        if (value && typeof value.toJSON === "function") {
          value = value.toJSON();
        }
        if (!value || typeof value !== "object") {
          const node2 = new Scalar2.Scalar(value);
          if (ref)
            ref.node = node2;
          return node2;
        }
        tagObj = value instanceof Map ? schema[identity.MAP] : Symbol.iterator in Object(value) ? schema[identity.SEQ] : schema[identity.MAP];
      }
      if (onTagObj) {
        onTagObj(tagObj);
        delete ctx.onTagObj;
      }
      const node = tagObj?.createNode ? tagObj.createNode(ctx.schema, value, ctx) : typeof tagObj?.nodeClass?.from === "function" ? tagObj.nodeClass.from(ctx.schema, value, ctx) : new Scalar2.Scalar(value);
      if (tagName)
        node.tag = tagName;
      else if (!tagObj.default)
        node.tag = tagObj.tag;
      if (ref)
        ref.node = node;
      return node;
    }
    exports.createNode = createNode;
  }
});

// node_modules/yaml/dist/nodes/Collection.js
var require_Collection = __commonJS({
  "node_modules/yaml/dist/nodes/Collection.js"(exports) {
    "use strict";
    var createNode = require_createNode();
    var identity = require_identity();
    var Node = require_Node();
    function collectionFromPath(schema, path, value) {
      let v = value;
      for (let i = path.length - 1; i >= 0; --i) {
        const k = path[i];
        if (typeof k === "number" && Number.isInteger(k) && k >= 0) {
          const a = [];
          a[k] = v;
          v = a;
        } else {
          v = /* @__PURE__ */ new Map([[k, v]]);
        }
      }
      return createNode.createNode(v, void 0, {
        aliasDuplicateObjects: false,
        keepUndefined: false,
        onAnchor: () => {
          throw new Error("This should not happen, please report a bug.");
        },
        schema,
        sourceObjects: /* @__PURE__ */ new Map()
      });
    }
    var isEmptyPath = (path) => path == null || typeof path === "object" && !!path[Symbol.iterator]().next().done;
    var Collection = class extends Node.NodeBase {
      constructor(type, schema) {
        super(type);
        Object.defineProperty(this, "schema", {
          value: schema,
          configurable: true,
          enumerable: false,
          writable: true
        });
      }
      /**
       * Create a copy of this collection.
       *
       * @param schema - If defined, overwrites the original's schema
       */
      clone(schema) {
        const copy = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
        if (schema)
          copy.schema = schema;
        copy.items = copy.items.map((it) => identity.isNode(it) || identity.isPair(it) ? it.clone(schema) : it);
        if (this.range)
          copy.range = this.range.slice();
        return copy;
      }
      /**
       * Adds a value to the collection. For `!!map` and `!!omap` the value must
       * be a Pair instance or a `{ key, value }` object, which may not have a key
       * that already exists in the map.
       */
      addIn(path, value) {
        if (isEmptyPath(path))
          this.add(value);
        else {
          const [key, ...rest] = path;
          const node = this.get(key, true);
          if (identity.isCollection(node))
            node.addIn(rest, value);
          else if (node === void 0 && this.schema)
            this.set(key, collectionFromPath(this.schema, rest, value));
          else
            throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
        }
      }
      /**
       * Removes a value from the collection.
       * @returns `true` if the item was found and removed.
       */
      deleteIn(path) {
        const [key, ...rest] = path;
        if (rest.length === 0)
          return this.delete(key);
        const node = this.get(key, true);
        if (identity.isCollection(node))
          return node.deleteIn(rest);
        else
          throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
      }
      /**
       * Returns item at `key`, or `undefined` if not found. By default unwraps
       * scalar values from their surrounding node; to disable set `keepScalar` to
       * `true` (collections are always returned intact).
       */
      getIn(path, keepScalar) {
        const [key, ...rest] = path;
        const node = this.get(key, true);
        if (rest.length === 0)
          return !keepScalar && identity.isScalar(node) ? node.value : node;
        else
          return identity.isCollection(node) ? node.getIn(rest, keepScalar) : void 0;
      }
      hasAllNullValues(allowScalar) {
        return this.items.every((node) => {
          if (!identity.isPair(node))
            return false;
          const n = node.value;
          return n == null || allowScalar && identity.isScalar(n) && n.value == null && !n.commentBefore && !n.comment && !n.tag;
        });
      }
      /**
       * Checks if the collection includes a value with the key `key`.
       */
      hasIn(path) {
        const [key, ...rest] = path;
        if (rest.length === 0)
          return this.has(key);
        const node = this.get(key, true);
        return identity.isCollection(node) ? node.hasIn(rest) : false;
      }
      /**
       * Sets a value in this collection. For `!!set`, `value` needs to be a
       * boolean to add/remove the item from the set.
       */
      setIn(path, value) {
        const [key, ...rest] = path;
        if (rest.length === 0) {
          this.set(key, value);
        } else {
          const node = this.get(key, true);
          if (identity.isCollection(node))
            node.setIn(rest, value);
          else if (node === void 0 && this.schema)
            this.set(key, collectionFromPath(this.schema, rest, value));
          else
            throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
        }
      }
    };
    exports.Collection = Collection;
    exports.collectionFromPath = collectionFromPath;
    exports.isEmptyPath = isEmptyPath;
  }
});

// node_modules/yaml/dist/stringify/stringifyComment.js
var require_stringifyComment = __commonJS({
  "node_modules/yaml/dist/stringify/stringifyComment.js"(exports) {
    "use strict";
    var stringifyComment = (str) => str.replace(/^(?!$)(?: $)?/gm, "#");
    function indentComment(comment, indent) {
      if (/^\n+$/.test(comment))
        return comment.substring(1);
      return indent ? comment.replace(/^(?! *$)/gm, indent) : comment;
    }
    var lineComment = (str, indent, comment) => str.endsWith("\n") ? indentComment(comment, indent) : comment.includes("\n") ? "\n" + indentComment(comment, indent) : (str.endsWith(" ") ? "" : " ") + comment;
    exports.indentComment = indentComment;
    exports.lineComment = lineComment;
    exports.stringifyComment = stringifyComment;
  }
});

// node_modules/yaml/dist/stringify/foldFlowLines.js
var require_foldFlowLines = __commonJS({
  "node_modules/yaml/dist/stringify/foldFlowLines.js"(exports) {
    "use strict";
    var FOLD_FLOW = "flow";
    var FOLD_BLOCK = "block";
    var FOLD_QUOTED = "quoted";
    function foldFlowLines(text, indent, mode = "flow", { indentAtStart, lineWidth = 80, minContentWidth = 20, onFold, onOverflow } = {}) {
      if (!lineWidth || lineWidth < 0)
        return text;
      if (lineWidth < minContentWidth)
        minContentWidth = 0;
      const endStep = Math.max(1 + minContentWidth, 1 + lineWidth - indent.length);
      if (text.length <= endStep)
        return text;
      const folds = [];
      const escapedFolds = {};
      let end = lineWidth - indent.length;
      if (typeof indentAtStart === "number") {
        if (indentAtStart > lineWidth - Math.max(2, minContentWidth))
          folds.push(0);
        else
          end = lineWidth - indentAtStart;
      }
      let split = void 0;
      let prev = void 0;
      let overflow = false;
      let i = -1;
      let escStart = -1;
      let escEnd = -1;
      if (mode === FOLD_BLOCK) {
        i = consumeMoreIndentedLines(text, i, indent.length);
        if (i !== -1)
          end = i + endStep;
      }
      for (let ch; ch = text[i += 1]; ) {
        if (mode === FOLD_QUOTED && ch === "\\") {
          escStart = i;
          switch (text[i + 1]) {
            case "x":
              i += 3;
              break;
            case "u":
              i += 5;
              break;
            case "U":
              i += 9;
              break;
            default:
              i += 1;
          }
          escEnd = i;
        }
        if (ch === "\n") {
          if (mode === FOLD_BLOCK)
            i = consumeMoreIndentedLines(text, i, indent.length);
          end = i + indent.length + endStep;
          split = void 0;
        } else {
          if (ch === " " && prev && prev !== " " && prev !== "\n" && prev !== "	") {
            const next = text[i + 1];
            if (next && next !== " " && next !== "\n" && next !== "	")
              split = i;
          }
          if (i >= end) {
            if (split) {
              folds.push(split);
              end = split + endStep;
              split = void 0;
            } else if (mode === FOLD_QUOTED) {
              while (prev === " " || prev === "	") {
                prev = ch;
                ch = text[i += 1];
                overflow = true;
              }
              const j = i > escEnd + 1 ? i - 2 : escStart - 1;
              if (escapedFolds[j])
                return text;
              folds.push(j);
              escapedFolds[j] = true;
              end = j + endStep;
              split = void 0;
            } else {
              overflow = true;
            }
          }
        }
        prev = ch;
      }
      if (overflow && onOverflow)
        onOverflow();
      if (folds.length === 0)
        return text;
      if (onFold)
        onFold();
      let res = text.slice(0, folds[0]);
      for (let i2 = 0; i2 < folds.length; ++i2) {
        const fold = folds[i2];
        const end2 = folds[i2 + 1] || text.length;
        if (fold === 0)
          res = `
${indent}${text.slice(0, end2)}`;
        else {
          if (mode === FOLD_QUOTED && escapedFolds[fold])
            res += `${text[fold]}\\`;
          res += `
${indent}${text.slice(fold + 1, end2)}`;
        }
      }
      return res;
    }
    function consumeMoreIndentedLines(text, i, indent) {
      let end = i;
      let start = i + 1;
      let ch = text[start];
      while (ch === " " || ch === "	") {
        if (i < start + indent) {
          ch = text[++i];
        } else {
          do {
            ch = text[++i];
          } while (ch && ch !== "\n");
          end = i;
          start = i + 1;
          ch = text[start];
        }
      }
      return end;
    }
    exports.FOLD_BLOCK = FOLD_BLOCK;
    exports.FOLD_FLOW = FOLD_FLOW;
    exports.FOLD_QUOTED = FOLD_QUOTED;
    exports.foldFlowLines = foldFlowLines;
  }
});

// node_modules/yaml/dist/stringify/stringifyString.js
var require_stringifyString = __commonJS({
  "node_modules/yaml/dist/stringify/stringifyString.js"(exports) {
    "use strict";
    var Scalar2 = require_Scalar();
    var foldFlowLines = require_foldFlowLines();
    var getFoldOptions = (ctx, isBlock) => ({
      indentAtStart: isBlock ? ctx.indent.length : ctx.indentAtStart,
      lineWidth: ctx.options.lineWidth,
      minContentWidth: ctx.options.minContentWidth
    });
    var containsDocumentMarker = (str) => /^(%|---|\.\.\.)/m.test(str);
    function lineLengthOverLimit(str, lineWidth, indentLength) {
      if (!lineWidth || lineWidth < 0)
        return false;
      const limit = lineWidth - indentLength;
      const strLen = str.length;
      if (strLen <= limit)
        return false;
      for (let i = 0, start = 0; i < strLen; ++i) {
        if (str[i] === "\n") {
          if (i - start > limit)
            return true;
          start = i + 1;
          if (strLen - start <= limit)
            return false;
        }
      }
      return true;
    }
    function doubleQuotedString(value, ctx) {
      const json = JSON.stringify(value);
      if (ctx.options.doubleQuotedAsJSON)
        return json;
      const { implicitKey } = ctx;
      const minMultiLineLength = ctx.options.doubleQuotedMinMultiLineLength;
      const indent = ctx.indent || (containsDocumentMarker(value) ? "  " : "");
      let str = "";
      let start = 0;
      for (let i = 0, ch = json[i]; ch; ch = json[++i]) {
        if (ch === " " && json[i + 1] === "\\" && json[i + 2] === "n") {
          str += json.slice(start, i) + "\\ ";
          i += 1;
          start = i;
          ch = "\\";
        }
        if (ch === "\\")
          switch (json[i + 1]) {
            case "u":
              {
                str += json.slice(start, i);
                const code = json.substr(i + 2, 4);
                switch (code) {
                  case "0000":
                    str += "\\0";
                    break;
                  case "0007":
                    str += "\\a";
                    break;
                  case "000b":
                    str += "\\v";
                    break;
                  case "001b":
                    str += "\\e";
                    break;
                  case "0085":
                    str += "\\N";
                    break;
                  case "00a0":
                    str += "\\_";
                    break;
                  case "2028":
                    str += "\\L";
                    break;
                  case "2029":
                    str += "\\P";
                    break;
                  default:
                    if (code.substr(0, 2) === "00")
                      str += "\\x" + code.substr(2);
                    else
                      str += json.substr(i, 6);
                }
                i += 5;
                start = i + 1;
              }
              break;
            case "n":
              if (implicitKey || json[i + 2] === '"' || json.length < minMultiLineLength) {
                i += 1;
              } else {
                str += json.slice(start, i) + "\n\n";
                while (json[i + 2] === "\\" && json[i + 3] === "n" && json[i + 4] !== '"') {
                  str += "\n";
                  i += 2;
                }
                str += indent;
                if (json[i + 2] === " ")
                  str += "\\";
                i += 1;
                start = i + 1;
              }
              break;
            default:
              i += 1;
          }
      }
      str = start ? str + json.slice(start) : json;
      return implicitKey ? str : foldFlowLines.foldFlowLines(str, indent, foldFlowLines.FOLD_QUOTED, getFoldOptions(ctx, false));
    }
    function singleQuotedString(value, ctx) {
      if (ctx.options.singleQuote === false || ctx.implicitKey && value.includes("\n") || /[ \t]\n|\n[ \t]/.test(value))
        return doubleQuotedString(value, ctx);
      const indent = ctx.indent || (containsDocumentMarker(value) ? "  " : "");
      const res = "'" + value.replace(/'/g, "''").replace(/\n+/g, `$&
${indent}`) + "'";
      return ctx.implicitKey ? res : foldFlowLines.foldFlowLines(res, indent, foldFlowLines.FOLD_FLOW, getFoldOptions(ctx, false));
    }
    function quotedString(value, ctx) {
      const { singleQuote } = ctx.options;
      let qs;
      if (singleQuote === false)
        qs = doubleQuotedString;
      else {
        const hasDouble = value.includes('"');
        const hasSingle = value.includes("'");
        if (hasDouble && !hasSingle)
          qs = singleQuotedString;
        else if (hasSingle && !hasDouble)
          qs = doubleQuotedString;
        else
          qs = singleQuote ? singleQuotedString : doubleQuotedString;
      }
      return qs(value, ctx);
    }
    var blockEndNewlines;
    try {
      blockEndNewlines = new RegExp("(^|(?<!\n))\n+(?!\n|$)", "g");
    } catch {
      blockEndNewlines = /\n+(?!\n|$)/g;
    }
    function blockString({ comment, type, value }, ctx, onComment, onChompKeep) {
      const { blockQuote, commentString, lineWidth } = ctx.options;
      if (!blockQuote || /\n[\t ]+$/.test(value)) {
        return quotedString(value, ctx);
      }
      const indent = ctx.indent || (ctx.forceBlockIndent || containsDocumentMarker(value) ? "  " : "");
      const literal = blockQuote === "literal" ? true : blockQuote === "folded" || type === Scalar2.Scalar.BLOCK_FOLDED ? false : type === Scalar2.Scalar.BLOCK_LITERAL ? true : !lineLengthOverLimit(value, lineWidth, indent.length);
      if (!value)
        return literal ? "|\n" : ">\n";
      let chomp;
      let endStart;
      for (endStart = value.length; endStart > 0; --endStart) {
        const ch = value[endStart - 1];
        if (ch !== "\n" && ch !== "	" && ch !== " ")
          break;
      }
      let end = value.substring(endStart);
      const endNlPos = end.indexOf("\n");
      if (endNlPos === -1) {
        chomp = "-";
      } else if (value === end || endNlPos !== end.length - 1) {
        chomp = "+";
        if (onChompKeep)
          onChompKeep();
      } else {
        chomp = "";
      }
      if (end) {
        value = value.slice(0, -end.length);
        if (end[end.length - 1] === "\n")
          end = end.slice(0, -1);
        end = end.replace(blockEndNewlines, `$&${indent}`);
      }
      let startWithSpace = false;
      let startEnd;
      let startNlPos = -1;
      for (startEnd = 0; startEnd < value.length; ++startEnd) {
        const ch = value[startEnd];
        if (ch === " ")
          startWithSpace = true;
        else if (ch === "\n")
          startNlPos = startEnd;
        else
          break;
      }
      let start = value.substring(0, startNlPos < startEnd ? startNlPos + 1 : startEnd);
      if (start) {
        value = value.substring(start.length);
        start = start.replace(/\n+/g, `$&${indent}`);
      }
      const indentSize = indent ? "2" : "1";
      let header = (startWithSpace ? indentSize : "") + chomp;
      if (comment) {
        header += " " + commentString(comment.replace(/ ?[\r\n]+/g, " "));
        if (onComment)
          onComment();
      }
      if (!literal) {
        const foldedValue = value.replace(/\n+/g, "\n$&").replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2").replace(/\n+/g, `$&${indent}`);
        let literalFallback = false;
        const foldOptions = getFoldOptions(ctx, true);
        if (blockQuote !== "folded" && type !== Scalar2.Scalar.BLOCK_FOLDED) {
          foldOptions.onOverflow = () => {
            literalFallback = true;
          };
        }
        const body = foldFlowLines.foldFlowLines(`${start}${foldedValue}${end}`, indent, foldFlowLines.FOLD_BLOCK, foldOptions);
        if (!literalFallback)
          return `>${header}
${indent}${body}`;
      }
      value = value.replace(/\n+/g, `$&${indent}`);
      return `|${header}
${indent}${start}${value}${end}`;
    }
    function plainString(item, ctx, onComment, onChompKeep) {
      const { type, value } = item;
      const { actualString, implicitKey, indent, indentStep, inFlow } = ctx;
      if (implicitKey && value.includes("\n") || inFlow && /[[\]{},]/.test(value)) {
        return quotedString(value, ctx);
      }
      if (/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(value)) {
        return implicitKey || inFlow || !value.includes("\n") ? quotedString(value, ctx) : blockString(item, ctx, onComment, onChompKeep);
      }
      if (!implicitKey && !inFlow && type !== Scalar2.Scalar.PLAIN && value.includes("\n")) {
        return blockString(item, ctx, onComment, onChompKeep);
      }
      if (containsDocumentMarker(value)) {
        if (indent === "") {
          ctx.forceBlockIndent = true;
          return blockString(item, ctx, onComment, onChompKeep);
        } else if (implicitKey && indent === indentStep) {
          return quotedString(value, ctx);
        }
      }
      const str = value.replace(/\n+/g, `$&
${indent}`);
      if (actualString) {
        const test = (tag) => tag.default && tag.tag !== "tag:yaml.org,2002:str" && tag.test?.test(str);
        const { compat, tags } = ctx.doc.schema;
        if (tags.some(test) || compat?.some(test))
          return quotedString(value, ctx);
      }
      return implicitKey ? str : foldFlowLines.foldFlowLines(str, indent, foldFlowLines.FOLD_FLOW, getFoldOptions(ctx, false));
    }
    function stringifyString(item, ctx, onComment, onChompKeep) {
      const { implicitKey, inFlow } = ctx;
      const ss = typeof item.value === "string" ? item : Object.assign({}, item, { value: String(item.value) });
      let { type } = item;
      if (type !== Scalar2.Scalar.QUOTE_DOUBLE) {
        if (/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(ss.value))
          type = Scalar2.Scalar.QUOTE_DOUBLE;
      }
      const _stringify = (_type) => {
        switch (_type) {
          case Scalar2.Scalar.BLOCK_FOLDED:
          case Scalar2.Scalar.BLOCK_LITERAL:
            return implicitKey || inFlow ? quotedString(ss.value, ctx) : blockString(ss, ctx, onComment, onChompKeep);
          case Scalar2.Scalar.QUOTE_DOUBLE:
            return doubleQuotedString(ss.value, ctx);
          case Scalar2.Scalar.QUOTE_SINGLE:
            return singleQuotedString(ss.value, ctx);
          case Scalar2.Scalar.PLAIN:
            return plainString(ss, ctx, onComment, onChompKeep);
          default:
            return null;
        }
      };
      let res = _stringify(type);
      if (res === null) {
        const { defaultKeyType, defaultStringType } = ctx.options;
        const t = implicitKey && defaultKeyType || defaultStringType;
        res = _stringify(t);
        if (res === null)
          throw new Error(`Unsupported default string type ${t}`);
      }
      return res;
    }
    exports.stringifyString = stringifyString;
  }
});

// node_modules/yaml/dist/stringify/stringify.js
var require_stringify = __commonJS({
  "node_modules/yaml/dist/stringify/stringify.js"(exports) {
    "use strict";
    var anchors = require_anchors();
    var identity = require_identity();
    var stringifyComment = require_stringifyComment();
    var stringifyString = require_stringifyString();
    function createStringifyContext(doc, options) {
      const opt = Object.assign({
        blockQuote: true,
        commentString: stringifyComment.stringifyComment,
        defaultKeyType: null,
        defaultStringType: "PLAIN",
        directives: null,
        doubleQuotedAsJSON: false,
        doubleQuotedMinMultiLineLength: 40,
        falseStr: "false",
        flowCollectionPadding: true,
        indentSeq: true,
        lineWidth: 80,
        minContentWidth: 20,
        nullStr: "null",
        simpleKeys: false,
        singleQuote: null,
        trailingComma: false,
        trueStr: "true",
        verifyAliasOrder: true
      }, doc.schema.toStringOptions, options);
      let inFlow;
      switch (opt.collectionStyle) {
        case "block":
          inFlow = false;
          break;
        case "flow":
          inFlow = true;
          break;
        default:
          inFlow = null;
      }
      return {
        anchors: /* @__PURE__ */ new Set(),
        doc,
        flowCollectionPadding: opt.flowCollectionPadding ? " " : "",
        indent: "",
        indentStep: typeof opt.indent === "number" ? " ".repeat(opt.indent) : "  ",
        inFlow,
        options: opt
      };
    }
    function getTagObject(tags, item) {
      if (item.tag) {
        const match = tags.filter((t) => t.tag === item.tag);
        if (match.length > 0)
          return match.find((t) => t.format === item.format) ?? match[0];
      }
      let tagObj = void 0;
      let obj;
      if (identity.isScalar(item)) {
        obj = item.value;
        let match = tags.filter((t) => t.identify?.(obj));
        if (match.length > 1) {
          const testMatch = match.filter((t) => t.test);
          if (testMatch.length > 0)
            match = testMatch;
        }
        tagObj = match.find((t) => t.format === item.format) ?? match.find((t) => !t.format);
      } else {
        obj = item;
        tagObj = tags.find((t) => t.nodeClass && obj instanceof t.nodeClass);
      }
      if (!tagObj) {
        const name = obj?.constructor?.name ?? (obj === null ? "null" : typeof obj);
        throw new Error(`Tag not resolved for ${name} value`);
      }
      return tagObj;
    }
    function stringifyProps(node, tagObj, { anchors: anchors$1, doc }) {
      if (!doc.directives)
        return "";
      const props = [];
      const anchor = (identity.isScalar(node) || identity.isCollection(node)) && node.anchor;
      if (anchor && anchors.anchorIsValid(anchor)) {
        anchors$1.add(anchor);
        props.push(`&${anchor}`);
      }
      const tag = node.tag ?? (tagObj.default ? null : tagObj.tag);
      if (tag)
        props.push(doc.directives.tagString(tag));
      return props.join(" ");
    }
    function stringify(item, ctx, onComment, onChompKeep) {
      if (identity.isPair(item))
        return item.toString(ctx, onComment, onChompKeep);
      if (identity.isAlias(item)) {
        if (ctx.doc.directives)
          return item.toString(ctx);
        if (ctx.resolvedAliases?.has(item)) {
          throw new TypeError(`Cannot stringify circular structure without alias nodes`);
        } else {
          if (ctx.resolvedAliases)
            ctx.resolvedAliases.add(item);
          else
            ctx.resolvedAliases = /* @__PURE__ */ new Set([item]);
          item = item.resolve(ctx.doc);
        }
      }
      let tagObj = void 0;
      const node = identity.isNode(item) ? item : ctx.doc.createNode(item, { onTagObj: (o) => tagObj = o });
      tagObj ?? (tagObj = getTagObject(ctx.doc.schema.tags, node));
      const props = stringifyProps(node, tagObj, ctx);
      if (props.length > 0)
        ctx.indentAtStart = (ctx.indentAtStart ?? 0) + props.length + 1;
      const str = typeof tagObj.stringify === "function" ? tagObj.stringify(node, ctx, onComment, onChompKeep) : identity.isScalar(node) ? stringifyString.stringifyString(node, ctx, onComment, onChompKeep) : node.toString(ctx, onComment, onChompKeep);
      if (!props)
        return str;
      return identity.isScalar(node) || str[0] === "{" || str[0] === "[" ? `${props} ${str}` : `${props}
${ctx.indent}${str}`;
    }
    exports.createStringifyContext = createStringifyContext;
    exports.stringify = stringify;
  }
});

// node_modules/yaml/dist/stringify/stringifyPair.js
var require_stringifyPair = __commonJS({
  "node_modules/yaml/dist/stringify/stringifyPair.js"(exports) {
    "use strict";
    var identity = require_identity();
    var Scalar2 = require_Scalar();
    var stringify = require_stringify();
    var stringifyComment = require_stringifyComment();
    function stringifyPair({ key, value }, ctx, onComment, onChompKeep) {
      const { allNullValues, doc, indent, indentStep, options: { commentString, indentSeq, simpleKeys } } = ctx;
      let keyComment = identity.isNode(key) && key.comment || null;
      if (simpleKeys) {
        if (keyComment) {
          throw new Error("With simple keys, key nodes cannot have comments");
        }
        if (identity.isCollection(key) || !identity.isNode(key) && typeof key === "object") {
          const msg = "With simple keys, collection cannot be used as a key value";
          throw new Error(msg);
        }
      }
      let explicitKey = !simpleKeys && (!key || keyComment && value == null && !ctx.inFlow || identity.isCollection(key) || (identity.isScalar(key) ? key.type === Scalar2.Scalar.BLOCK_FOLDED || key.type === Scalar2.Scalar.BLOCK_LITERAL : typeof key === "object"));
      ctx = Object.assign({}, ctx, {
        allNullValues: false,
        implicitKey: !explicitKey && (simpleKeys || !allNullValues),
        indent: indent + indentStep
      });
      let keyCommentDone = false;
      let chompKeep = false;
      let str = stringify.stringify(key, ctx, () => keyCommentDone = true, () => chompKeep = true);
      if (!explicitKey && !ctx.inFlow && str.length > 1024) {
        if (simpleKeys)
          throw new Error("With simple keys, single line scalar must not span more than 1024 characters");
        explicitKey = true;
      }
      if (ctx.inFlow) {
        if (allNullValues || value == null) {
          if (keyCommentDone && onComment)
            onComment();
          return str === "" ? "?" : explicitKey ? `? ${str}` : str;
        }
      } else if (allNullValues && !simpleKeys || value == null && explicitKey) {
        str = `? ${str}`;
        if (keyComment && !keyCommentDone) {
          str += stringifyComment.lineComment(str, ctx.indent, commentString(keyComment));
        } else if (chompKeep && onChompKeep)
          onChompKeep();
        return str;
      }
      if (keyCommentDone)
        keyComment = null;
      if (explicitKey) {
        if (keyComment)
          str += stringifyComment.lineComment(str, ctx.indent, commentString(keyComment));
        str = `? ${str}
${indent}:`;
      } else {
        str = `${str}:`;
        if (keyComment)
          str += stringifyComment.lineComment(str, ctx.indent, commentString(keyComment));
      }
      let vsb, vcb, valueComment;
      if (identity.isNode(value)) {
        vsb = !!value.spaceBefore;
        vcb = value.commentBefore;
        valueComment = value.comment;
      } else {
        vsb = false;
        vcb = null;
        valueComment = null;
        if (value && typeof value === "object")
          value = doc.createNode(value);
      }
      ctx.implicitKey = false;
      if (!explicitKey && !keyComment && identity.isScalar(value))
        ctx.indentAtStart = str.length + 1;
      chompKeep = false;
      if (!indentSeq && indentStep.length >= 2 && !ctx.inFlow && !explicitKey && identity.isSeq(value) && !value.flow && !value.tag && !value.anchor) {
        ctx.indent = ctx.indent.substring(2);
      }
      let valueCommentDone = false;
      const valueStr = stringify.stringify(value, ctx, () => valueCommentDone = true, () => chompKeep = true);
      let ws = " ";
      if (keyComment || vsb || vcb) {
        ws = vsb ? "\n" : "";
        if (vcb) {
          const cs = commentString(vcb);
          ws += `
${stringifyComment.indentComment(cs, ctx.indent)}`;
        }
        if (valueStr === "" && !ctx.inFlow) {
          if (ws === "\n" && valueComment)
            ws = "\n\n";
        } else {
          ws += `
${ctx.indent}`;
        }
      } else if (!explicitKey && identity.isCollection(value)) {
        const vs0 = valueStr[0];
        const nl0 = valueStr.indexOf("\n");
        const hasNewline = nl0 !== -1;
        const flow = ctx.inFlow ?? value.flow ?? value.items.length === 0;
        if (hasNewline || !flow) {
          let hasPropsLine = false;
          if (hasNewline && (vs0 === "&" || vs0 === "!")) {
            let sp0 = valueStr.indexOf(" ");
            if (vs0 === "&" && sp0 !== -1 && sp0 < nl0 && valueStr[sp0 + 1] === "!") {
              sp0 = valueStr.indexOf(" ", sp0 + 1);
            }
            if (sp0 === -1 || nl0 < sp0)
              hasPropsLine = true;
          }
          if (!hasPropsLine)
            ws = `
${ctx.indent}`;
        }
      } else if (valueStr === "" || valueStr[0] === "\n") {
        ws = "";
      }
      str += ws + valueStr;
      if (ctx.inFlow) {
        if (valueCommentDone && onComment)
          onComment();
      } else if (valueComment && !valueCommentDone) {
        str += stringifyComment.lineComment(str, ctx.indent, commentString(valueComment));
      } else if (chompKeep && onChompKeep) {
        onChompKeep();
      }
      return str;
    }
    exports.stringifyPair = stringifyPair;
  }
});

// node_modules/yaml/dist/log.js
var require_log = __commonJS({
  "node_modules/yaml/dist/log.js"(exports) {
    "use strict";
    var node_process = __require("process");
    function debug(logLevel, ...messages) {
      if (logLevel === "debug")
        console.log(...messages);
    }
    function warn(logLevel, warning) {
      if (logLevel === "debug" || logLevel === "warn") {
        if (typeof node_process.emitWarning === "function")
          node_process.emitWarning(warning);
        else
          console.warn(warning);
      }
    }
    exports.debug = debug;
    exports.warn = warn;
  }
});

// node_modules/yaml/dist/schema/yaml-1.1/merge.js
var require_merge = __commonJS({
  "node_modules/yaml/dist/schema/yaml-1.1/merge.js"(exports) {
    "use strict";
    var identity = require_identity();
    var Scalar2 = require_Scalar();
    var MERGE_KEY = "<<";
    var merge = {
      identify: (value) => value === MERGE_KEY || typeof value === "symbol" && value.description === MERGE_KEY,
      default: "key",
      tag: "tag:yaml.org,2002:merge",
      test: /^<<$/,
      resolve: () => Object.assign(new Scalar2.Scalar(Symbol(MERGE_KEY)), {
        addToJSMap: addMergeToJSMap
      }),
      stringify: () => MERGE_KEY
    };
    var isMergeKey = (ctx, key) => (merge.identify(key) || identity.isScalar(key) && (!key.type || key.type === Scalar2.Scalar.PLAIN) && merge.identify(key.value)) && ctx?.doc.schema.tags.some((tag) => tag.tag === merge.tag && tag.default);
    function addMergeToJSMap(ctx, map, value) {
      const source = resolveAliasValue(ctx, value);
      if (identity.isSeq(source))
        for (const it of source.items)
          mergeValue(ctx, map, it);
      else if (Array.isArray(source))
        for (const it of source)
          mergeValue(ctx, map, it);
      else
        mergeValue(ctx, map, source);
    }
    function mergeValue(ctx, map, value) {
      const source = resolveAliasValue(ctx, value);
      if (!identity.isMap(source))
        throw new Error("Merge sources must be maps or map aliases");
      const srcMap = source.toJSON(null, ctx, Map);
      for (const [key, value2] of srcMap) {
        if (map instanceof Map) {
          if (!map.has(key))
            map.set(key, value2);
        } else if (map instanceof Set) {
          map.add(key);
        } else if (!Object.prototype.hasOwnProperty.call(map, key)) {
          Object.defineProperty(map, key, {
            value: value2,
            writable: true,
            enumerable: true,
            configurable: true
          });
        }
      }
      return map;
    }
    function resolveAliasValue(ctx, value) {
      return ctx && identity.isAlias(value) ? value.resolve(ctx.doc, ctx) : value;
    }
    exports.addMergeToJSMap = addMergeToJSMap;
    exports.isMergeKey = isMergeKey;
    exports.merge = merge;
  }
});

// node_modules/yaml/dist/nodes/addPairToJSMap.js
var require_addPairToJSMap = __commonJS({
  "node_modules/yaml/dist/nodes/addPairToJSMap.js"(exports) {
    "use strict";
    var log = require_log();
    var merge = require_merge();
    var stringify = require_stringify();
    var identity = require_identity();
    var toJS = require_toJS();
    function addPairToJSMap(ctx, map, { key, value }) {
      if (identity.isNode(key) && key.addToJSMap)
        key.addToJSMap(ctx, map, value);
      else if (merge.isMergeKey(ctx, key))
        merge.addMergeToJSMap(ctx, map, value);
      else {
        const jsKey = toJS.toJS(key, "", ctx);
        if (map instanceof Map) {
          map.set(jsKey, toJS.toJS(value, jsKey, ctx));
        } else if (map instanceof Set) {
          map.add(jsKey);
        } else {
          const stringKey = stringifyKey(key, jsKey, ctx);
          const jsValue = toJS.toJS(value, stringKey, ctx);
          if (stringKey in map)
            Object.defineProperty(map, stringKey, {
              value: jsValue,
              writable: true,
              enumerable: true,
              configurable: true
            });
          else
            map[stringKey] = jsValue;
        }
      }
      return map;
    }
    function stringifyKey(key, jsKey, ctx) {
      if (jsKey === null)
        return "";
      if (typeof jsKey !== "object")
        return String(jsKey);
      if (identity.isNode(key) && ctx?.doc) {
        const strCtx = stringify.createStringifyContext(ctx.doc, {});
        strCtx.anchors = /* @__PURE__ */ new Set();
        for (const node of ctx.anchors.keys())
          strCtx.anchors.add(node.anchor);
        strCtx.inFlow = true;
        strCtx.inStringifyKey = true;
        const strKey = key.toString(strCtx);
        if (!ctx.mapKeyWarned) {
          let jsonStr = JSON.stringify(strKey);
          if (jsonStr.length > 40)
            jsonStr = jsonStr.substring(0, 36) + '..."';
          log.warn(ctx.doc.options.logLevel, `Keys with collection values will be stringified due to JS Object restrictions: ${jsonStr}. Set mapAsMap: true to use object keys.`);
          ctx.mapKeyWarned = true;
        }
        return strKey;
      }
      return JSON.stringify(jsKey);
    }
    exports.addPairToJSMap = addPairToJSMap;
  }
});

// node_modules/yaml/dist/nodes/Pair.js
var require_Pair = __commonJS({
  "node_modules/yaml/dist/nodes/Pair.js"(exports) {
    "use strict";
    var createNode = require_createNode();
    var stringifyPair = require_stringifyPair();
    var addPairToJSMap = require_addPairToJSMap();
    var identity = require_identity();
    function createPair(key, value, ctx) {
      const k = createNode.createNode(key, void 0, ctx);
      const v = createNode.createNode(value, void 0, ctx);
      return new Pair(k, v);
    }
    var Pair = class _Pair {
      constructor(key, value = null) {
        Object.defineProperty(this, identity.NODE_TYPE, { value: identity.PAIR });
        this.key = key;
        this.value = value;
      }
      clone(schema) {
        let { key, value } = this;
        if (identity.isNode(key))
          key = key.clone(schema);
        if (identity.isNode(value))
          value = value.clone(schema);
        return new _Pair(key, value);
      }
      toJSON(_, ctx) {
        const pair = ctx?.mapAsMap ? /* @__PURE__ */ new Map() : {};
        return addPairToJSMap.addPairToJSMap(ctx, pair, this);
      }
      toString(ctx, onComment, onChompKeep) {
        return ctx?.doc ? stringifyPair.stringifyPair(this, ctx, onComment, onChompKeep) : JSON.stringify(this);
      }
    };
    exports.Pair = Pair;
    exports.createPair = createPair;
  }
});

// node_modules/yaml/dist/stringify/stringifyCollection.js
var require_stringifyCollection = __commonJS({
  "node_modules/yaml/dist/stringify/stringifyCollection.js"(exports) {
    "use strict";
    var identity = require_identity();
    var stringify = require_stringify();
    var stringifyComment = require_stringifyComment();
    function stringifyCollection(collection, ctx, options) {
      const flow = ctx.inFlow ?? collection.flow;
      const stringify2 = flow ? stringifyFlowCollection : stringifyBlockCollection;
      return stringify2(collection, ctx, options);
    }
    function stringifyBlockCollection({ comment, items: items2 }, ctx, { blockItemPrefix, flowChars, itemIndent, onChompKeep, onComment }) {
      const { indent, options: { commentString } } = ctx;
      const itemCtx = Object.assign({}, ctx, { indent: itemIndent, type: null });
      let chompKeep = false;
      const lines = [];
      for (let i = 0; i < items2.length; ++i) {
        const item = items2[i];
        let comment2 = null;
        if (identity.isNode(item)) {
          if (!chompKeep && item.spaceBefore)
            lines.push("");
          addCommentBefore(ctx, lines, item.commentBefore, chompKeep);
          if (item.comment)
            comment2 = item.comment;
        } else if (identity.isPair(item)) {
          const ik = identity.isNode(item.key) ? item.key : null;
          if (ik) {
            if (!chompKeep && ik.spaceBefore)
              lines.push("");
            addCommentBefore(ctx, lines, ik.commentBefore, chompKeep);
          }
        }
        chompKeep = false;
        let str2 = stringify.stringify(item, itemCtx, () => comment2 = null, () => chompKeep = true);
        if (comment2)
          str2 += stringifyComment.lineComment(str2, itemIndent, commentString(comment2));
        if (chompKeep && comment2)
          chompKeep = false;
        lines.push(blockItemPrefix + str2);
      }
      let str;
      if (lines.length === 0) {
        str = flowChars.start + flowChars.end;
      } else {
        str = lines[0];
        for (let i = 1; i < lines.length; ++i) {
          const line = lines[i];
          str += line ? `
${indent}${line}` : "\n";
        }
      }
      if (comment) {
        str += "\n" + stringifyComment.indentComment(commentString(comment), indent);
        if (onComment)
          onComment();
      } else if (chompKeep && onChompKeep)
        onChompKeep();
      return str;
    }
    function stringifyFlowCollection({ items: items2 }, ctx, { flowChars, itemIndent }) {
      const { indent, indentStep, flowCollectionPadding: fcPadding, options: { commentString } } = ctx;
      itemIndent += indentStep;
      const itemCtx = Object.assign({}, ctx, {
        indent: itemIndent,
        inFlow: true,
        type: null
      });
      let reqNewline = false;
      let linesAtValue = 0;
      const lines = [];
      for (let i = 0; i < items2.length; ++i) {
        const item = items2[i];
        let comment = null;
        if (identity.isNode(item)) {
          if (item.spaceBefore)
            lines.push("");
          addCommentBefore(ctx, lines, item.commentBefore, false);
          if (item.comment)
            comment = item.comment;
        } else if (identity.isPair(item)) {
          const ik = identity.isNode(item.key) ? item.key : null;
          if (ik) {
            if (ik.spaceBefore)
              lines.push("");
            addCommentBefore(ctx, lines, ik.commentBefore, false);
            if (ik.comment)
              reqNewline = true;
          }
          const iv = identity.isNode(item.value) ? item.value : null;
          if (iv) {
            if (iv.comment)
              comment = iv.comment;
            if (iv.commentBefore)
              reqNewline = true;
          } else if (item.value == null && ik?.comment) {
            comment = ik.comment;
          }
        }
        if (comment)
          reqNewline = true;
        let str = stringify.stringify(item, itemCtx, () => comment = null);
        reqNewline || (reqNewline = lines.length > linesAtValue || str.includes("\n"));
        if (i < items2.length - 1) {
          str += ",";
        } else if (ctx.options.trailingComma) {
          if (ctx.options.lineWidth > 0) {
            reqNewline || (reqNewline = lines.reduce((sum, line) => sum + line.length + 2, 2) + (str.length + 2) > ctx.options.lineWidth);
          }
          if (reqNewline) {
            str += ",";
          }
        }
        if (comment)
          str += stringifyComment.lineComment(str, itemIndent, commentString(comment));
        lines.push(str);
        linesAtValue = lines.length;
      }
      const { start, end } = flowChars;
      if (lines.length === 0) {
        return start + end;
      } else {
        if (!reqNewline) {
          const len = lines.reduce((sum, line) => sum + line.length + 2, 2);
          reqNewline = ctx.options.lineWidth > 0 && len > ctx.options.lineWidth;
        }
        if (reqNewline) {
          let str = start;
          for (const line of lines)
            str += line ? `
${indentStep}${indent}${line}` : "\n";
          return `${str}
${indent}${end}`;
        } else {
          return `${start}${fcPadding}${lines.join(" ")}${fcPadding}${end}`;
        }
      }
    }
    function addCommentBefore({ indent, options: { commentString } }, lines, comment, chompKeep) {
      if (comment && chompKeep)
        comment = comment.replace(/^\n+/, "");
      if (comment) {
        const ic = stringifyComment.indentComment(commentString(comment), indent);
        lines.push(ic.trimStart());
      }
    }
    exports.stringifyCollection = stringifyCollection;
  }
});

// node_modules/yaml/dist/nodes/YAMLMap.js
var require_YAMLMap = __commonJS({
  "node_modules/yaml/dist/nodes/YAMLMap.js"(exports) {
    "use strict";
    var stringifyCollection = require_stringifyCollection();
    var addPairToJSMap = require_addPairToJSMap();
    var Collection = require_Collection();
    var identity = require_identity();
    var Pair = require_Pair();
    var Scalar2 = require_Scalar();
    function findPair(items2, key) {
      const k = identity.isScalar(key) ? key.value : key;
      for (const it of items2) {
        if (identity.isPair(it)) {
          if (it.key === key || it.key === k)
            return it;
          if (identity.isScalar(it.key) && it.key.value === k)
            return it;
        }
      }
      return void 0;
    }
    var YAMLMap = class extends Collection.Collection {
      static get tagName() {
        return "tag:yaml.org,2002:map";
      }
      constructor(schema) {
        super(identity.MAP, schema);
        this.items = [];
      }
      /**
       * A generic collection parsing method that can be extended
       * to other node classes that inherit from YAMLMap
       */
      static from(schema, obj, ctx) {
        const { keepUndefined, replacer } = ctx;
        const map = new this(schema);
        const add = (key, value) => {
          if (typeof replacer === "function")
            value = replacer.call(obj, key, value);
          else if (Array.isArray(replacer) && !replacer.includes(key))
            return;
          if (value !== void 0 || keepUndefined)
            map.items.push(Pair.createPair(key, value, ctx));
        };
        if (obj instanceof Map) {
          for (const [key, value] of obj)
            add(key, value);
        } else if (obj && typeof obj === "object") {
          for (const key of Object.keys(obj))
            add(key, obj[key]);
        }
        if (typeof schema.sortMapEntries === "function") {
          map.items.sort(schema.sortMapEntries);
        }
        return map;
      }
      /**
       * Adds a value to the collection.
       *
       * @param overwrite - If not set `true`, using a key that is already in the
       *   collection will throw. Otherwise, overwrites the previous value.
       */
      add(pair, overwrite) {
        let _pair;
        if (identity.isPair(pair))
          _pair = pair;
        else if (!pair || typeof pair !== "object" || !("key" in pair)) {
          _pair = new Pair.Pair(pair, pair?.value);
        } else
          _pair = new Pair.Pair(pair.key, pair.value);
        const prev = findPair(this.items, _pair.key);
        const sortEntries = this.schema?.sortMapEntries;
        if (prev) {
          if (!overwrite)
            throw new Error(`Key ${_pair.key} already set`);
          if (identity.isScalar(prev.value) && Scalar2.isScalarValue(_pair.value))
            prev.value.value = _pair.value;
          else
            prev.value = _pair.value;
        } else if (sortEntries) {
          const i = this.items.findIndex((item) => sortEntries(_pair, item) < 0);
          if (i === -1)
            this.items.push(_pair);
          else
            this.items.splice(i, 0, _pair);
        } else {
          this.items.push(_pair);
        }
      }
      delete(key) {
        const it = findPair(this.items, key);
        if (!it)
          return false;
        const del = this.items.splice(this.items.indexOf(it), 1);
        return del.length > 0;
      }
      get(key, keepScalar) {
        const it = findPair(this.items, key);
        const node = it?.value;
        return (!keepScalar && identity.isScalar(node) ? node.value : node) ?? void 0;
      }
      has(key) {
        return !!findPair(this.items, key);
      }
      set(key, value) {
        this.add(new Pair.Pair(key, value), true);
      }
      /**
       * @param ctx - Conversion context, originally set in Document#toJS()
       * @param {Class} Type - If set, forces the returned collection type
       * @returns Instance of Type, Map, or Object
       */
      toJSON(_, ctx, Type) {
        const map = Type ? new Type() : ctx?.mapAsMap ? /* @__PURE__ */ new Map() : {};
        if (ctx?.onCreate)
          ctx.onCreate(map);
        for (const item of this.items)
          addPairToJSMap.addPairToJSMap(ctx, map, item);
        return map;
      }
      toString(ctx, onComment, onChompKeep) {
        if (!ctx)
          return JSON.stringify(this);
        for (const item of this.items) {
          if (!identity.isPair(item))
            throw new Error(`Map items must all be pairs; found ${JSON.stringify(item)} instead`);
        }
        if (!ctx.allNullValues && this.hasAllNullValues(false))
          ctx = Object.assign({}, ctx, { allNullValues: true });
        return stringifyCollection.stringifyCollection(this, ctx, {
          blockItemPrefix: "",
          flowChars: { start: "{", end: "}" },
          itemIndent: ctx.indent || "",
          onChompKeep,
          onComment
        });
      }
    };
    exports.YAMLMap = YAMLMap;
    exports.findPair = findPair;
  }
});

// node_modules/yaml/dist/schema/common/map.js
var require_map = __commonJS({
  "node_modules/yaml/dist/schema/common/map.js"(exports) {
    "use strict";
    var identity = require_identity();
    var YAMLMap = require_YAMLMap();
    var map = {
      collection: "map",
      default: true,
      nodeClass: YAMLMap.YAMLMap,
      tag: "tag:yaml.org,2002:map",
      resolve(map2, onError) {
        if (!identity.isMap(map2))
          onError("Expected a mapping for this tag");
        return map2;
      },
      createNode: (schema, obj, ctx) => YAMLMap.YAMLMap.from(schema, obj, ctx)
    };
    exports.map = map;
  }
});

// node_modules/yaml/dist/nodes/YAMLSeq.js
var require_YAMLSeq = __commonJS({
  "node_modules/yaml/dist/nodes/YAMLSeq.js"(exports) {
    "use strict";
    var createNode = require_createNode();
    var stringifyCollection = require_stringifyCollection();
    var Collection = require_Collection();
    var identity = require_identity();
    var Scalar2 = require_Scalar();
    var toJS = require_toJS();
    var YAMLSeq = class extends Collection.Collection {
      static get tagName() {
        return "tag:yaml.org,2002:seq";
      }
      constructor(schema) {
        super(identity.SEQ, schema);
        this.items = [];
      }
      add(value) {
        this.items.push(value);
      }
      /**
       * Removes a value from the collection.
       *
       * `key` must contain a representation of an integer for this to succeed.
       * It may be wrapped in a `Scalar`.
       *
       * @returns `true` if the item was found and removed.
       */
      delete(key) {
        const idx = asItemIndex(key);
        if (typeof idx !== "number")
          return false;
        const del = this.items.splice(idx, 1);
        return del.length > 0;
      }
      get(key, keepScalar) {
        const idx = asItemIndex(key);
        if (typeof idx !== "number")
          return void 0;
        const it = this.items[idx];
        return !keepScalar && identity.isScalar(it) ? it.value : it;
      }
      /**
       * Checks if the collection includes a value with the key `key`.
       *
       * `key` must contain a representation of an integer for this to succeed.
       * It may be wrapped in a `Scalar`.
       */
      has(key) {
        const idx = asItemIndex(key);
        return typeof idx === "number" && idx < this.items.length;
      }
      /**
       * Sets a value in this collection. For `!!set`, `value` needs to be a
       * boolean to add/remove the item from the set.
       *
       * If `key` does not contain a representation of an integer, this will throw.
       * It may be wrapped in a `Scalar`.
       */
      set(key, value) {
        const idx = asItemIndex(key);
        if (typeof idx !== "number")
          throw new Error(`Expected a valid index, not ${key}.`);
        const prev = this.items[idx];
        if (identity.isScalar(prev) && Scalar2.isScalarValue(value))
          prev.value = value;
        else
          this.items[idx] = value;
      }
      toJSON(_, ctx) {
        const seq = [];
        if (ctx?.onCreate)
          ctx.onCreate(seq);
        let i = 0;
        for (const item of this.items)
          seq.push(toJS.toJS(item, String(i++), ctx));
        return seq;
      }
      toString(ctx, onComment, onChompKeep) {
        if (!ctx)
          return JSON.stringify(this);
        return stringifyCollection.stringifyCollection(this, ctx, {
          blockItemPrefix: "- ",
          flowChars: { start: "[", end: "]" },
          itemIndent: (ctx.indent || "") + "  ",
          onChompKeep,
          onComment
        });
      }
      static from(schema, obj, ctx) {
        const { replacer } = ctx;
        const seq = new this(schema);
        if (obj && Symbol.iterator in Object(obj)) {
          let i = 0;
          for (let it of obj) {
            if (typeof replacer === "function") {
              const key = obj instanceof Set ? it : String(i++);
              it = replacer.call(obj, key, it);
            }
            seq.items.push(createNode.createNode(it, void 0, ctx));
          }
        }
        return seq;
      }
    };
    function asItemIndex(key) {
      let idx = identity.isScalar(key) ? key.value : key;
      if (idx && typeof idx === "string")
        idx = Number(idx);
      return typeof idx === "number" && Number.isInteger(idx) && idx >= 0 ? idx : null;
    }
    exports.YAMLSeq = YAMLSeq;
  }
});

// node_modules/yaml/dist/schema/common/seq.js
var require_seq = __commonJS({
  "node_modules/yaml/dist/schema/common/seq.js"(exports) {
    "use strict";
    var identity = require_identity();
    var YAMLSeq = require_YAMLSeq();
    var seq = {
      collection: "seq",
      default: true,
      nodeClass: YAMLSeq.YAMLSeq,
      tag: "tag:yaml.org,2002:seq",
      resolve(seq2, onError) {
        if (!identity.isSeq(seq2))
          onError("Expected a sequence for this tag");
        return seq2;
      },
      createNode: (schema, obj, ctx) => YAMLSeq.YAMLSeq.from(schema, obj, ctx)
    };
    exports.seq = seq;
  }
});

// node_modules/yaml/dist/schema/common/string.js
var require_string = __commonJS({
  "node_modules/yaml/dist/schema/common/string.js"(exports) {
    "use strict";
    var stringifyString = require_stringifyString();
    var string = {
      identify: (value) => typeof value === "string",
      default: true,
      tag: "tag:yaml.org,2002:str",
      resolve: (str) => str,
      stringify(item, ctx, onComment, onChompKeep) {
        ctx = Object.assign({ actualString: true }, ctx);
        return stringifyString.stringifyString(item, ctx, onComment, onChompKeep);
      }
    };
    exports.string = string;
  }
});

// node_modules/yaml/dist/schema/common/null.js
var require_null = __commonJS({
  "node_modules/yaml/dist/schema/common/null.js"(exports) {
    "use strict";
    var Scalar2 = require_Scalar();
    var nullTag = {
      identify: (value) => value == null,
      createNode: () => new Scalar2.Scalar(null),
      default: true,
      tag: "tag:yaml.org,2002:null",
      test: /^(?:~|[Nn]ull|NULL)?$/,
      resolve: () => new Scalar2.Scalar(null),
      stringify: ({ source }, ctx) => typeof source === "string" && nullTag.test.test(source) ? source : ctx.options.nullStr
    };
    exports.nullTag = nullTag;
  }
});

// node_modules/yaml/dist/schema/core/bool.js
var require_bool = __commonJS({
  "node_modules/yaml/dist/schema/core/bool.js"(exports) {
    "use strict";
    var Scalar2 = require_Scalar();
    var boolTag = {
      identify: (value) => typeof value === "boolean",
      default: true,
      tag: "tag:yaml.org,2002:bool",
      test: /^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,
      resolve: (str) => new Scalar2.Scalar(str[0] === "t" || str[0] === "T"),
      stringify({ source, value }, ctx) {
        if (source && boolTag.test.test(source)) {
          const sv = source[0] === "t" || source[0] === "T";
          if (value === sv)
            return source;
        }
        return value ? ctx.options.trueStr : ctx.options.falseStr;
      }
    };
    exports.boolTag = boolTag;
  }
});

// node_modules/yaml/dist/stringify/stringifyNumber.js
var require_stringifyNumber = __commonJS({
  "node_modules/yaml/dist/stringify/stringifyNumber.js"(exports) {
    "use strict";
    function stringifyNumber({ format, minFractionDigits, tag, value }) {
      if (typeof value === "bigint")
        return String(value);
      const num = typeof value === "number" ? value : Number(value);
      if (!isFinite(num))
        return isNaN(num) ? ".nan" : num < 0 ? "-.inf" : ".inf";
      let n = Object.is(value, -0) ? "-0" : JSON.stringify(value);
      if (!format && minFractionDigits && (!tag || tag === "tag:yaml.org,2002:float") && /^-?\d/.test(n) && !n.includes("e")) {
        let i = n.indexOf(".");
        if (i < 0) {
          i = n.length;
          n += ".";
        }
        let d = minFractionDigits - (n.length - i - 1);
        while (d-- > 0)
          n += "0";
      }
      return n;
    }
    exports.stringifyNumber = stringifyNumber;
  }
});

// node_modules/yaml/dist/schema/core/float.js
var require_float = __commonJS({
  "node_modules/yaml/dist/schema/core/float.js"(exports) {
    "use strict";
    var Scalar2 = require_Scalar();
    var stringifyNumber = require_stringifyNumber();
    var floatNaN = {
      identify: (value) => typeof value === "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
      resolve: (str) => str.slice(-3).toLowerCase() === "nan" ? NaN : str[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
      stringify: stringifyNumber.stringifyNumber
    };
    var floatExp = {
      identify: (value) => typeof value === "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      format: "EXP",
      test: /^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,
      resolve: (str) => parseFloat(str),
      stringify(node) {
        const num = Number(node.value);
        return isFinite(num) ? num.toExponential() : stringifyNumber.stringifyNumber(node);
      }
    };
    var float = {
      identify: (value) => typeof value === "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      test: /^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,
      resolve(str) {
        const node = new Scalar2.Scalar(parseFloat(str));
        const dot = str.indexOf(".");
        if (dot !== -1 && str[str.length - 1] === "0")
          node.minFractionDigits = str.length - dot - 1;
        return node;
      },
      stringify: stringifyNumber.stringifyNumber
    };
    exports.float = float;
    exports.floatExp = floatExp;
    exports.floatNaN = floatNaN;
  }
});

// node_modules/yaml/dist/schema/core/int.js
var require_int = __commonJS({
  "node_modules/yaml/dist/schema/core/int.js"(exports) {
    "use strict";
    var stringifyNumber = require_stringifyNumber();
    var intIdentify = (value) => typeof value === "bigint" || Number.isInteger(value);
    var intResolve = (str, offset, radix, { intAsBigInt }) => intAsBigInt ? BigInt(str) : parseInt(str.substring(offset), radix);
    function intStringify(node, radix, prefix) {
      const { value } = node;
      if (intIdentify(value) && value >= 0)
        return prefix + value.toString(radix);
      return stringifyNumber.stringifyNumber(node);
    }
    var intOct = {
      identify: (value) => intIdentify(value) && value >= 0,
      default: true,
      tag: "tag:yaml.org,2002:int",
      format: "OCT",
      test: /^0o[0-7]+$/,
      resolve: (str, _onError, opt) => intResolve(str, 2, 8, opt),
      stringify: (node) => intStringify(node, 8, "0o")
    };
    var int = {
      identify: intIdentify,
      default: true,
      tag: "tag:yaml.org,2002:int",
      test: /^[-+]?[0-9]+$/,
      resolve: (str, _onError, opt) => intResolve(str, 0, 10, opt),
      stringify: stringifyNumber.stringifyNumber
    };
    var intHex = {
      identify: (value) => intIdentify(value) && value >= 0,
      default: true,
      tag: "tag:yaml.org,2002:int",
      format: "HEX",
      test: /^0x[0-9a-fA-F]+$/,
      resolve: (str, _onError, opt) => intResolve(str, 2, 16, opt),
      stringify: (node) => intStringify(node, 16, "0x")
    };
    exports.int = int;
    exports.intHex = intHex;
    exports.intOct = intOct;
  }
});

// node_modules/yaml/dist/schema/core/schema.js
var require_schema = __commonJS({
  "node_modules/yaml/dist/schema/core/schema.js"(exports) {
    "use strict";
    var map = require_map();
    var _null = require_null();
    var seq = require_seq();
    var string = require_string();
    var bool = require_bool();
    var float = require_float();
    var int = require_int();
    var schema = [
      map.map,
      seq.seq,
      string.string,
      _null.nullTag,
      bool.boolTag,
      int.intOct,
      int.int,
      int.intHex,
      float.floatNaN,
      float.floatExp,
      float.float
    ];
    exports.schema = schema;
  }
});

// node_modules/yaml/dist/schema/json/schema.js
var require_schema2 = __commonJS({
  "node_modules/yaml/dist/schema/json/schema.js"(exports) {
    "use strict";
    var Scalar2 = require_Scalar();
    var map = require_map();
    var seq = require_seq();
    function intIdentify(value) {
      return typeof value === "bigint" || Number.isInteger(value);
    }
    var stringifyJSON = ({ value }) => JSON.stringify(value);
    var jsonScalars = [
      {
        identify: (value) => typeof value === "string",
        default: true,
        tag: "tag:yaml.org,2002:str",
        resolve: (str) => str,
        stringify: stringifyJSON
      },
      {
        identify: (value) => value == null,
        createNode: () => new Scalar2.Scalar(null),
        default: true,
        tag: "tag:yaml.org,2002:null",
        test: /^null$/,
        resolve: () => null,
        stringify: stringifyJSON
      },
      {
        identify: (value) => typeof value === "boolean",
        default: true,
        tag: "tag:yaml.org,2002:bool",
        test: /^true$|^false$/,
        resolve: (str) => str === "true",
        stringify: stringifyJSON
      },
      {
        identify: intIdentify,
        default: true,
        tag: "tag:yaml.org,2002:int",
        test: /^-?(?:0|[1-9][0-9]*)$/,
        resolve: (str, _onError, { intAsBigInt }) => intAsBigInt ? BigInt(str) : parseInt(str, 10),
        stringify: ({ value }) => intIdentify(value) ? value.toString() : JSON.stringify(value)
      },
      {
        identify: (value) => typeof value === "number",
        default: true,
        tag: "tag:yaml.org,2002:float",
        test: /^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,
        resolve: (str) => parseFloat(str),
        stringify: stringifyJSON
      }
    ];
    var jsonError = {
      default: true,
      tag: "",
      test: /^/,
      resolve(str, onError) {
        onError(`Unresolved plain scalar ${JSON.stringify(str)}`);
        return str;
      }
    };
    var schema = [map.map, seq.seq].concat(jsonScalars, jsonError);
    exports.schema = schema;
  }
});

// node_modules/yaml/dist/schema/yaml-1.1/binary.js
var require_binary = __commonJS({
  "node_modules/yaml/dist/schema/yaml-1.1/binary.js"(exports) {
    "use strict";
    var node_buffer = __require("buffer");
    var Scalar2 = require_Scalar();
    var stringifyString = require_stringifyString();
    var binary = {
      identify: (value) => value instanceof Uint8Array,
      // Buffer inherits from Uint8Array
      default: false,
      tag: "tag:yaml.org,2002:binary",
      /**
       * Returns a Buffer in node and an Uint8Array in browsers
       *
       * To use the resulting buffer as an image, you'll want to do something like:
       *
       *   const blob = new Blob([buffer], { type: 'image/jpeg' })
       *   document.querySelector('#photo').src = URL.createObjectURL(blob)
       */
      resolve(src, onError) {
        if (typeof node_buffer.Buffer === "function") {
          return node_buffer.Buffer.from(src, "base64");
        } else if (typeof atob === "function") {
          const str = atob(src.replace(/[\n\r]/g, ""));
          const buffer = new Uint8Array(str.length);
          for (let i = 0; i < str.length; ++i)
            buffer[i] = str.charCodeAt(i);
          return buffer;
        } else {
          onError("This environment does not support reading binary tags; either Buffer or atob is required");
          return src;
        }
      },
      stringify({ comment, type, value }, ctx, onComment, onChompKeep) {
        if (!value)
          return "";
        const buf = value;
        let str;
        if (typeof node_buffer.Buffer === "function") {
          str = buf instanceof node_buffer.Buffer ? buf.toString("base64") : node_buffer.Buffer.from(buf.buffer).toString("base64");
        } else if (typeof btoa === "function") {
          let s = "";
          for (let i = 0; i < buf.length; ++i)
            s += String.fromCharCode(buf[i]);
          str = btoa(s);
        } else {
          throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");
        }
        type ?? (type = Scalar2.Scalar.BLOCK_LITERAL);
        if (type !== Scalar2.Scalar.QUOTE_DOUBLE) {
          const lineWidth = Math.max(ctx.options.lineWidth - ctx.indent.length, ctx.options.minContentWidth);
          const n = Math.ceil(str.length / lineWidth);
          const lines = new Array(n);
          for (let i = 0, o = 0; i < n; ++i, o += lineWidth) {
            lines[i] = str.substr(o, lineWidth);
          }
          str = lines.join(type === Scalar2.Scalar.BLOCK_LITERAL ? "\n" : " ");
        }
        return stringifyString.stringifyString({ comment, type, value: str }, ctx, onComment, onChompKeep);
      }
    };
    exports.binary = binary;
  }
});

// node_modules/yaml/dist/schema/yaml-1.1/pairs.js
var require_pairs = __commonJS({
  "node_modules/yaml/dist/schema/yaml-1.1/pairs.js"(exports) {
    "use strict";
    var identity = require_identity();
    var Pair = require_Pair();
    var Scalar2 = require_Scalar();
    var YAMLSeq = require_YAMLSeq();
    function resolvePairs(seq, onError) {
      if (identity.isSeq(seq)) {
        for (let i = 0; i < seq.items.length; ++i) {
          let item = seq.items[i];
          if (identity.isPair(item))
            continue;
          else if (identity.isMap(item)) {
            if (item.items.length > 1)
              onError("Each pair must have its own sequence indicator");
            const pair = item.items[0] || new Pair.Pair(new Scalar2.Scalar(null));
            if (item.commentBefore)
              pair.key.commentBefore = pair.key.commentBefore ? `${item.commentBefore}
${pair.key.commentBefore}` : item.commentBefore;
            if (item.comment) {
              const cn = pair.value ?? pair.key;
              cn.comment = cn.comment ? `${item.comment}
${cn.comment}` : item.comment;
            }
            item = pair;
          }
          seq.items[i] = identity.isPair(item) ? item : new Pair.Pair(item);
        }
      } else
        onError("Expected a sequence for this tag");
      return seq;
    }
    function createPairs(schema, iterable, ctx) {
      const { replacer } = ctx;
      const pairs2 = new YAMLSeq.YAMLSeq(schema);
      pairs2.tag = "tag:yaml.org,2002:pairs";
      let i = 0;
      if (iterable && Symbol.iterator in Object(iterable))
        for (let it of iterable) {
          if (typeof replacer === "function")
            it = replacer.call(iterable, String(i++), it);
          let key, value;
          if (Array.isArray(it)) {
            if (it.length === 2) {
              key = it[0];
              value = it[1];
            } else
              throw new TypeError(`Expected [key, value] tuple: ${it}`);
          } else if (it && it instanceof Object) {
            const keys = Object.keys(it);
            if (keys.length === 1) {
              key = keys[0];
              value = it[key];
            } else {
              throw new TypeError(`Expected tuple with one key, not ${keys.length} keys`);
            }
          } else {
            key = it;
          }
          pairs2.items.push(Pair.createPair(key, value, ctx));
        }
      return pairs2;
    }
    var pairs = {
      collection: "seq",
      default: false,
      tag: "tag:yaml.org,2002:pairs",
      resolve: resolvePairs,
      createNode: createPairs
    };
    exports.createPairs = createPairs;
    exports.pairs = pairs;
    exports.resolvePairs = resolvePairs;
  }
});

// node_modules/yaml/dist/schema/yaml-1.1/omap.js
var require_omap = __commonJS({
  "node_modules/yaml/dist/schema/yaml-1.1/omap.js"(exports) {
    "use strict";
    var identity = require_identity();
    var toJS = require_toJS();
    var YAMLMap = require_YAMLMap();
    var YAMLSeq = require_YAMLSeq();
    var pairs = require_pairs();
    var YAMLOMap = class _YAMLOMap extends YAMLSeq.YAMLSeq {
      constructor() {
        super();
        this.add = YAMLMap.YAMLMap.prototype.add.bind(this);
        this.delete = YAMLMap.YAMLMap.prototype.delete.bind(this);
        this.get = YAMLMap.YAMLMap.prototype.get.bind(this);
        this.has = YAMLMap.YAMLMap.prototype.has.bind(this);
        this.set = YAMLMap.YAMLMap.prototype.set.bind(this);
        this.tag = _YAMLOMap.tag;
      }
      /**
       * If `ctx` is given, the return type is actually `Map<unknown, unknown>`,
       * but TypeScript won't allow widening the signature of a child method.
       */
      toJSON(_, ctx) {
        if (!ctx)
          return super.toJSON(_);
        const map = /* @__PURE__ */ new Map();
        if (ctx?.onCreate)
          ctx.onCreate(map);
        for (const pair of this.items) {
          let key, value;
          if (identity.isPair(pair)) {
            key = toJS.toJS(pair.key, "", ctx);
            value = toJS.toJS(pair.value, key, ctx);
          } else {
            key = toJS.toJS(pair, "", ctx);
          }
          if (map.has(key))
            throw new Error("Ordered maps must not include duplicate keys");
          map.set(key, value);
        }
        return map;
      }
      static from(schema, iterable, ctx) {
        const pairs$1 = pairs.createPairs(schema, iterable, ctx);
        const omap2 = new this();
        omap2.items = pairs$1.items;
        return omap2;
      }
    };
    YAMLOMap.tag = "tag:yaml.org,2002:omap";
    var omap = {
      collection: "seq",
      identify: (value) => value instanceof Map,
      nodeClass: YAMLOMap,
      default: false,
      tag: "tag:yaml.org,2002:omap",
      resolve(seq, onError) {
        const pairs$1 = pairs.resolvePairs(seq, onError);
        const seenKeys = [];
        for (const { key } of pairs$1.items) {
          if (identity.isScalar(key)) {
            if (seenKeys.includes(key.value)) {
              onError(`Ordered maps must not include duplicate keys: ${key.value}`);
            } else {
              seenKeys.push(key.value);
            }
          }
        }
        return Object.assign(new YAMLOMap(), pairs$1);
      },
      createNode: (schema, iterable, ctx) => YAMLOMap.from(schema, iterable, ctx)
    };
    exports.YAMLOMap = YAMLOMap;
    exports.omap = omap;
  }
});

// node_modules/yaml/dist/schema/yaml-1.1/bool.js
var require_bool2 = __commonJS({
  "node_modules/yaml/dist/schema/yaml-1.1/bool.js"(exports) {
    "use strict";
    var Scalar2 = require_Scalar();
    function boolStringify({ value, source }, ctx) {
      const boolObj = value ? trueTag : falseTag;
      if (source && boolObj.test.test(source))
        return source;
      return value ? ctx.options.trueStr : ctx.options.falseStr;
    }
    var trueTag = {
      identify: (value) => value === true,
      default: true,
      tag: "tag:yaml.org,2002:bool",
      test: /^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,
      resolve: () => new Scalar2.Scalar(true),
      stringify: boolStringify
    };
    var falseTag = {
      identify: (value) => value === false,
      default: true,
      tag: "tag:yaml.org,2002:bool",
      test: /^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,
      resolve: () => new Scalar2.Scalar(false),
      stringify: boolStringify
    };
    exports.falseTag = falseTag;
    exports.trueTag = trueTag;
  }
});

// node_modules/yaml/dist/schema/yaml-1.1/float.js
var require_float2 = __commonJS({
  "node_modules/yaml/dist/schema/yaml-1.1/float.js"(exports) {
    "use strict";
    var Scalar2 = require_Scalar();
    var stringifyNumber = require_stringifyNumber();
    var floatNaN = {
      identify: (value) => typeof value === "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
      resolve: (str) => str.slice(-3).toLowerCase() === "nan" ? NaN : str[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
      stringify: stringifyNumber.stringifyNumber
    };
    var floatExp = {
      identify: (value) => typeof value === "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      format: "EXP",
      test: /^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,
      resolve: (str) => parseFloat(str.replace(/_/g, "")),
      stringify(node) {
        const num = Number(node.value);
        return isFinite(num) ? num.toExponential() : stringifyNumber.stringifyNumber(node);
      }
    };
    var float = {
      identify: (value) => typeof value === "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      test: /^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,
      resolve(str) {
        const node = new Scalar2.Scalar(parseFloat(str.replace(/_/g, "")));
        const dot = str.indexOf(".");
        if (dot !== -1) {
          const f = str.substring(dot + 1).replace(/_/g, "");
          if (f[f.length - 1] === "0")
            node.minFractionDigits = f.length;
        }
        return node;
      },
      stringify: stringifyNumber.stringifyNumber
    };
    exports.float = float;
    exports.floatExp = floatExp;
    exports.floatNaN = floatNaN;
  }
});

// node_modules/yaml/dist/schema/yaml-1.1/int.js
var require_int2 = __commonJS({
  "node_modules/yaml/dist/schema/yaml-1.1/int.js"(exports) {
    "use strict";
    var stringifyNumber = require_stringifyNumber();
    var intIdentify = (value) => typeof value === "bigint" || Number.isInteger(value);
    function intResolve(str, offset, radix, { intAsBigInt }) {
      const sign = str[0];
      if (sign === "-" || sign === "+")
        offset += 1;
      str = str.substring(offset).replace(/_/g, "");
      if (intAsBigInt) {
        switch (radix) {
          case 2:
            str = `0b${str}`;
            break;
          case 8:
            str = `0o${str}`;
            break;
          case 16:
            str = `0x${str}`;
            break;
        }
        const n2 = BigInt(str);
        return sign === "-" ? BigInt(-1) * n2 : n2;
      }
      const n = parseInt(str, radix);
      return sign === "-" ? -1 * n : n;
    }
    function intStringify(node, radix, prefix) {
      const { value } = node;
      if (intIdentify(value)) {
        const str = value.toString(radix);
        return value < 0 ? "-" + prefix + str.substr(1) : prefix + str;
      }
      return stringifyNumber.stringifyNumber(node);
    }
    var intBin = {
      identify: intIdentify,
      default: true,
      tag: "tag:yaml.org,2002:int",
      format: "BIN",
      test: /^[-+]?0b[0-1_]+$/,
      resolve: (str, _onError, opt) => intResolve(str, 2, 2, opt),
      stringify: (node) => intStringify(node, 2, "0b")
    };
    var intOct = {
      identify: intIdentify,
      default: true,
      tag: "tag:yaml.org,2002:int",
      format: "OCT",
      test: /^[-+]?0[0-7_]+$/,
      resolve: (str, _onError, opt) => intResolve(str, 1, 8, opt),
      stringify: (node) => intStringify(node, 8, "0")
    };
    var int = {
      identify: intIdentify,
      default: true,
      tag: "tag:yaml.org,2002:int",
      test: /^[-+]?[0-9][0-9_]*$/,
      resolve: (str, _onError, opt) => intResolve(str, 0, 10, opt),
      stringify: stringifyNumber.stringifyNumber
    };
    var intHex = {
      identify: intIdentify,
      default: true,
      tag: "tag:yaml.org,2002:int",
      format: "HEX",
      test: /^[-+]?0x[0-9a-fA-F_]+$/,
      resolve: (str, _onError, opt) => intResolve(str, 2, 16, opt),
      stringify: (node) => intStringify(node, 16, "0x")
    };
    exports.int = int;
    exports.intBin = intBin;
    exports.intHex = intHex;
    exports.intOct = intOct;
  }
});

// node_modules/yaml/dist/schema/yaml-1.1/set.js
var require_set = __commonJS({
  "node_modules/yaml/dist/schema/yaml-1.1/set.js"(exports) {
    "use strict";
    var identity = require_identity();
    var Pair = require_Pair();
    var YAMLMap = require_YAMLMap();
    var YAMLSet = class _YAMLSet extends YAMLMap.YAMLMap {
      constructor(schema) {
        super(schema);
        this.tag = _YAMLSet.tag;
      }
      add(key) {
        let pair;
        if (identity.isPair(key))
          pair = key;
        else if (key && typeof key === "object" && "key" in key && "value" in key && key.value === null)
          pair = new Pair.Pair(key.key, null);
        else
          pair = new Pair.Pair(key, null);
        const prev = YAMLMap.findPair(this.items, pair.key);
        if (!prev)
          this.items.push(pair);
      }
      /**
       * If `keepPair` is `true`, returns the Pair matching `key`.
       * Otherwise, returns the value of that Pair's key.
       */
      get(key, keepPair) {
        const pair = YAMLMap.findPair(this.items, key);
        return !keepPair && identity.isPair(pair) ? identity.isScalar(pair.key) ? pair.key.value : pair.key : pair;
      }
      set(key, value) {
        if (typeof value !== "boolean")
          throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof value}`);
        const prev = YAMLMap.findPair(this.items, key);
        if (prev && !value) {
          this.items.splice(this.items.indexOf(prev), 1);
        } else if (!prev && value) {
          this.items.push(new Pair.Pair(key));
        }
      }
      toJSON(_, ctx) {
        return super.toJSON(_, ctx, Set);
      }
      toString(ctx, onComment, onChompKeep) {
        if (!ctx)
          return JSON.stringify(this);
        if (this.hasAllNullValues(true))
          return super.toString(Object.assign({}, ctx, { allNullValues: true }), onComment, onChompKeep);
        else
          throw new Error("Set items must all have null values");
      }
      static from(schema, iterable, ctx) {
        const { replacer } = ctx;
        const set2 = new this(schema);
        if (iterable && Symbol.iterator in Object(iterable))
          for (let value of iterable) {
            if (typeof replacer === "function")
              value = replacer.call(iterable, value, value);
            set2.items.push(Pair.createPair(value, null, ctx));
          }
        return set2;
      }
    };
    YAMLSet.tag = "tag:yaml.org,2002:set";
    var set = {
      collection: "map",
      identify: (value) => value instanceof Set,
      nodeClass: YAMLSet,
      default: false,
      tag: "tag:yaml.org,2002:set",
      createNode: (schema, iterable, ctx) => YAMLSet.from(schema, iterable, ctx),
      resolve(map, onError) {
        if (identity.isMap(map)) {
          if (map.hasAllNullValues(true))
            return Object.assign(new YAMLSet(), map);
          else
            onError("Set items must all have null values");
        } else
          onError("Expected a mapping for this tag");
        return map;
      }
    };
    exports.YAMLSet = YAMLSet;
    exports.set = set;
  }
});

// node_modules/yaml/dist/schema/yaml-1.1/timestamp.js
var require_timestamp = __commonJS({
  "node_modules/yaml/dist/schema/yaml-1.1/timestamp.js"(exports) {
    "use strict";
    var stringifyNumber = require_stringifyNumber();
    function parseSexagesimal(str, asBigInt) {
      const sign = str[0];
      const parts = sign === "-" || sign === "+" ? str.substring(1) : str;
      const num = (n) => asBigInt ? BigInt(n) : Number(n);
      const res = parts.replace(/_/g, "").split(":").reduce((res2, p) => res2 * num(60) + num(p), num(0));
      return sign === "-" ? num(-1) * res : res;
    }
    function stringifySexagesimal(node) {
      let { value } = node;
      let num = (n) => n;
      if (typeof value === "bigint")
        num = (n) => BigInt(n);
      else if (isNaN(value) || !isFinite(value))
        return stringifyNumber.stringifyNumber(node);
      let sign = "";
      if (value < 0) {
        sign = "-";
        value *= num(-1);
      }
      const _60 = num(60);
      const parts = [value % _60];
      if (value < 60) {
        parts.unshift(0);
      } else {
        value = (value - parts[0]) / _60;
        parts.unshift(value % _60);
        if (value >= 60) {
          value = (value - parts[0]) / _60;
          parts.unshift(value);
        }
      }
      return sign + parts.map((n) => String(n).padStart(2, "0")).join(":").replace(/000000\d*$/, "");
    }
    var intTime = {
      identify: (value) => typeof value === "bigint" || Number.isInteger(value),
      default: true,
      tag: "tag:yaml.org,2002:int",
      format: "TIME",
      test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,
      resolve: (str, _onError, { intAsBigInt }) => parseSexagesimal(str, intAsBigInt),
      stringify: stringifySexagesimal
    };
    var floatTime = {
      identify: (value) => typeof value === "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      format: "TIME",
      test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,
      resolve: (str) => parseSexagesimal(str, false),
      stringify: stringifySexagesimal
    };
    var timestamp = {
      identify: (value) => value instanceof Date,
      default: true,
      tag: "tag:yaml.org,2002:timestamp",
      // If the time zone is omitted, the timestamp is assumed to be specified in UTC. The time part
      // may be omitted altogether, resulting in a date format. In such a case, the time part is
      // assumed to be 00:00:00Z (start of day, UTC).
      test: RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),
      resolve(str) {
        const match = str.match(timestamp.test);
        if (!match)
          throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");
        const [, year, month, day, hour, minute, second] = match.map(Number);
        const millisec = match[7] ? Number((match[7] + "00").substr(1, 3)) : 0;
        let date = Date.UTC(year, month - 1, day, hour || 0, minute || 0, second || 0, millisec);
        const tz = match[8];
        if (tz && tz !== "Z") {
          let d = parseSexagesimal(tz, false);
          if (Math.abs(d) < 30)
            d *= 60;
          date -= 6e4 * d;
        }
        return new Date(date);
      },
      stringify: ({ value }) => value?.toISOString().replace(/(T00:00:00)?\.000Z$/, "") ?? ""
    };
    exports.floatTime = floatTime;
    exports.intTime = intTime;
    exports.timestamp = timestamp;
  }
});

// node_modules/yaml/dist/schema/yaml-1.1/schema.js
var require_schema3 = __commonJS({
  "node_modules/yaml/dist/schema/yaml-1.1/schema.js"(exports) {
    "use strict";
    var map = require_map();
    var _null = require_null();
    var seq = require_seq();
    var string = require_string();
    var binary = require_binary();
    var bool = require_bool2();
    var float = require_float2();
    var int = require_int2();
    var merge = require_merge();
    var omap = require_omap();
    var pairs = require_pairs();
    var set = require_set();
    var timestamp = require_timestamp();
    var schema = [
      map.map,
      seq.seq,
      string.string,
      _null.nullTag,
      bool.trueTag,
      bool.falseTag,
      int.intBin,
      int.intOct,
      int.int,
      int.intHex,
      float.floatNaN,
      float.floatExp,
      float.float,
      binary.binary,
      merge.merge,
      omap.omap,
      pairs.pairs,
      set.set,
      timestamp.intTime,
      timestamp.floatTime,
      timestamp.timestamp
    ];
    exports.schema = schema;
  }
});

// node_modules/yaml/dist/schema/tags.js
var require_tags = __commonJS({
  "node_modules/yaml/dist/schema/tags.js"(exports) {
    "use strict";
    var map = require_map();
    var _null = require_null();
    var seq = require_seq();
    var string = require_string();
    var bool = require_bool();
    var float = require_float();
    var int = require_int();
    var schema = require_schema();
    var schema$1 = require_schema2();
    var binary = require_binary();
    var merge = require_merge();
    var omap = require_omap();
    var pairs = require_pairs();
    var schema$2 = require_schema3();
    var set = require_set();
    var timestamp = require_timestamp();
    var schemas = /* @__PURE__ */ new Map([
      ["core", schema.schema],
      ["failsafe", [map.map, seq.seq, string.string]],
      ["json", schema$1.schema],
      ["yaml11", schema$2.schema],
      ["yaml-1.1", schema$2.schema]
    ]);
    var tagsByName = {
      binary: binary.binary,
      bool: bool.boolTag,
      float: float.float,
      floatExp: float.floatExp,
      floatNaN: float.floatNaN,
      floatTime: timestamp.floatTime,
      int: int.int,
      intHex: int.intHex,
      intOct: int.intOct,
      intTime: timestamp.intTime,
      map: map.map,
      merge: merge.merge,
      null: _null.nullTag,
      omap: omap.omap,
      pairs: pairs.pairs,
      seq: seq.seq,
      set: set.set,
      timestamp: timestamp.timestamp
    };
    var coreKnownTags = {
      "tag:yaml.org,2002:binary": binary.binary,
      "tag:yaml.org,2002:merge": merge.merge,
      "tag:yaml.org,2002:omap": omap.omap,
      "tag:yaml.org,2002:pairs": pairs.pairs,
      "tag:yaml.org,2002:set": set.set,
      "tag:yaml.org,2002:timestamp": timestamp.timestamp
    };
    function getTags(customTags, schemaName, addMergeTag) {
      const schemaTags = schemas.get(schemaName);
      if (schemaTags && !customTags) {
        return addMergeTag && !schemaTags.includes(merge.merge) ? schemaTags.concat(merge.merge) : schemaTags.slice();
      }
      let tags = schemaTags;
      if (!tags) {
        if (Array.isArray(customTags))
          tags = [];
        else {
          const keys = Array.from(schemas.keys()).filter((key) => key !== "yaml11").map((key) => JSON.stringify(key)).join(", ");
          throw new Error(`Unknown schema "${schemaName}"; use one of ${keys} or define customTags array`);
        }
      }
      if (Array.isArray(customTags)) {
        for (const tag of customTags)
          tags = tags.concat(tag);
      } else if (typeof customTags === "function") {
        tags = customTags(tags.slice());
      }
      if (addMergeTag)
        tags = tags.concat(merge.merge);
      return tags.reduce((tags2, tag) => {
        const tagObj = typeof tag === "string" ? tagsByName[tag] : tag;
        if (!tagObj) {
          const tagName = JSON.stringify(tag);
          const keys = Object.keys(tagsByName).map((key) => JSON.stringify(key)).join(", ");
          throw new Error(`Unknown custom tag ${tagName}; use one of ${keys}`);
        }
        if (!tags2.includes(tagObj))
          tags2.push(tagObj);
        return tags2;
      }, []);
    }
    exports.coreKnownTags = coreKnownTags;
    exports.getTags = getTags;
  }
});

// node_modules/yaml/dist/schema/Schema.js
var require_Schema = __commonJS({
  "node_modules/yaml/dist/schema/Schema.js"(exports) {
    "use strict";
    var identity = require_identity();
    var map = require_map();
    var seq = require_seq();
    var string = require_string();
    var tags = require_tags();
    var sortMapEntriesByKey = (a, b) => a.key < b.key ? -1 : a.key > b.key ? 1 : 0;
    var Schema = class _Schema {
      constructor({ compat, customTags, merge, resolveKnownTags, schema, sortMapEntries, toStringDefaults }) {
        this.compat = Array.isArray(compat) ? tags.getTags(compat, "compat") : compat ? tags.getTags(null, compat) : null;
        this.name = typeof schema === "string" && schema || "core";
        this.knownTags = resolveKnownTags ? tags.coreKnownTags : {};
        this.tags = tags.getTags(customTags, this.name, merge);
        this.toStringOptions = toStringDefaults ?? null;
        Object.defineProperty(this, identity.MAP, { value: map.map });
        Object.defineProperty(this, identity.SCALAR, { value: string.string });
        Object.defineProperty(this, identity.SEQ, { value: seq.seq });
        this.sortMapEntries = typeof sortMapEntries === "function" ? sortMapEntries : sortMapEntries === true ? sortMapEntriesByKey : null;
      }
      clone() {
        const copy = Object.create(_Schema.prototype, Object.getOwnPropertyDescriptors(this));
        copy.tags = this.tags.slice();
        return copy;
      }
    };
    exports.Schema = Schema;
  }
});

// node_modules/yaml/dist/stringify/stringifyDocument.js
var require_stringifyDocument = __commonJS({
  "node_modules/yaml/dist/stringify/stringifyDocument.js"(exports) {
    "use strict";
    var identity = require_identity();
    var stringify = require_stringify();
    var stringifyComment = require_stringifyComment();
    function stringifyDocument(doc, options) {
      const lines = [];
      let hasDirectives = options.directives === true;
      if (options.directives !== false && doc.directives) {
        const dir = doc.directives.toString(doc);
        if (dir) {
          lines.push(dir);
          hasDirectives = true;
        } else if (doc.directives.docStart)
          hasDirectives = true;
      }
      if (hasDirectives)
        lines.push("---");
      const ctx = stringify.createStringifyContext(doc, options);
      const { commentString } = ctx.options;
      if (doc.commentBefore) {
        if (lines.length !== 1)
          lines.unshift("");
        const cs = commentString(doc.commentBefore);
        lines.unshift(stringifyComment.indentComment(cs, ""));
      }
      let chompKeep = false;
      let contentComment = null;
      if (doc.contents) {
        if (identity.isNode(doc.contents)) {
          if (doc.contents.spaceBefore && hasDirectives)
            lines.push("");
          if (doc.contents.commentBefore) {
            const cs = commentString(doc.contents.commentBefore);
            lines.push(stringifyComment.indentComment(cs, ""));
          }
          ctx.forceBlockIndent = !!doc.comment;
          contentComment = doc.contents.comment;
        }
        const onChompKeep = contentComment ? void 0 : () => chompKeep = true;
        let body = stringify.stringify(doc.contents, ctx, () => contentComment = null, onChompKeep);
        if (contentComment)
          body += stringifyComment.lineComment(body, "", commentString(contentComment));
        if ((body[0] === "|" || body[0] === ">") && lines[lines.length - 1] === "---") {
          lines[lines.length - 1] = `--- ${body}`;
        } else
          lines.push(body);
      } else {
        lines.push(stringify.stringify(doc.contents, ctx));
      }
      if (doc.directives?.docEnd) {
        if (doc.comment) {
          const cs = commentString(doc.comment);
          if (cs.includes("\n")) {
            lines.push("...");
            lines.push(stringifyComment.indentComment(cs, ""));
          } else {
            lines.push(`... ${cs}`);
          }
        } else {
          lines.push("...");
        }
      } else {
        let dc = doc.comment;
        if (dc && chompKeep)
          dc = dc.replace(/^\n+/, "");
        if (dc) {
          if ((!chompKeep || contentComment) && lines[lines.length - 1] !== "")
            lines.push("");
          lines.push(stringifyComment.indentComment(commentString(dc), ""));
        }
      }
      return lines.join("\n") + "\n";
    }
    exports.stringifyDocument = stringifyDocument;
  }
});

// node_modules/yaml/dist/doc/Document.js
var require_Document = __commonJS({
  "node_modules/yaml/dist/doc/Document.js"(exports) {
    "use strict";
    var Alias = require_Alias();
    var Collection = require_Collection();
    var identity = require_identity();
    var Pair = require_Pair();
    var toJS = require_toJS();
    var Schema = require_Schema();
    var stringifyDocument = require_stringifyDocument();
    var anchors = require_anchors();
    var applyReviver = require_applyReviver();
    var createNode = require_createNode();
    var directives = require_directives();
    var Document = class _Document {
      constructor(value, replacer, options) {
        this.commentBefore = null;
        this.comment = null;
        this.errors = [];
        this.warnings = [];
        Object.defineProperty(this, identity.NODE_TYPE, { value: identity.DOC });
        let _replacer = null;
        if (typeof replacer === "function" || Array.isArray(replacer)) {
          _replacer = replacer;
        } else if (options === void 0 && replacer) {
          options = replacer;
          replacer = void 0;
        }
        const opt = Object.assign({
          intAsBigInt: false,
          keepSourceTokens: false,
          logLevel: "warn",
          prettyErrors: true,
          strict: true,
          stringKeys: false,
          uniqueKeys: true,
          version: "1.2"
        }, options);
        this.options = opt;
        let { version } = opt;
        if (options?._directives) {
          this.directives = options._directives.atDocument();
          if (this.directives.yaml.explicit)
            version = this.directives.yaml.version;
        } else
          this.directives = new directives.Directives({ version });
        this.setSchema(version, options);
        this.contents = value === void 0 ? null : this.createNode(value, _replacer, options);
      }
      /**
       * Create a deep copy of this Document and its contents.
       *
       * Custom Node values that inherit from `Object` still refer to their original instances.
       */
      clone() {
        const copy = Object.create(_Document.prototype, {
          [identity.NODE_TYPE]: { value: identity.DOC }
        });
        copy.commentBefore = this.commentBefore;
        copy.comment = this.comment;
        copy.errors = this.errors.slice();
        copy.warnings = this.warnings.slice();
        copy.options = Object.assign({}, this.options);
        if (this.directives)
          copy.directives = this.directives.clone();
        copy.schema = this.schema.clone();
        copy.contents = identity.isNode(this.contents) ? this.contents.clone(copy.schema) : this.contents;
        if (this.range)
          copy.range = this.range.slice();
        return copy;
      }
      /** Adds a value to the document. */
      add(value) {
        if (assertCollection(this.contents))
          this.contents.add(value);
      }
      /** Adds a value to the document. */
      addIn(path, value) {
        if (assertCollection(this.contents))
          this.contents.addIn(path, value);
      }
      /**
       * Create a new `Alias` node, ensuring that the target `node` has the required anchor.
       *
       * If `node` already has an anchor, `name` is ignored.
       * Otherwise, the `node.anchor` value will be set to `name`,
       * or if an anchor with that name is already present in the document,
       * `name` will be used as a prefix for a new unique anchor.
       * If `name` is undefined, the generated anchor will use 'a' as a prefix.
       */
      createAlias(node, name) {
        if (!node.anchor) {
          const prev = anchors.anchorNames(this);
          node.anchor = // eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing
          !name || prev.has(name) ? anchors.findNewAnchor(name || "a", prev) : name;
        }
        return new Alias.Alias(node.anchor);
      }
      createNode(value, replacer, options) {
        let _replacer = void 0;
        if (typeof replacer === "function") {
          value = replacer.call({ "": value }, "", value);
          _replacer = replacer;
        } else if (Array.isArray(replacer)) {
          const keyToStr = (v) => typeof v === "number" || v instanceof String || v instanceof Number;
          const asStr = replacer.filter(keyToStr).map(String);
          if (asStr.length > 0)
            replacer = replacer.concat(asStr);
          _replacer = replacer;
        } else if (options === void 0 && replacer) {
          options = replacer;
          replacer = void 0;
        }
        const { aliasDuplicateObjects, anchorPrefix, flow, keepUndefined, onTagObj, tag } = options ?? {};
        const { onAnchor, setAnchors, sourceObjects } = anchors.createNodeAnchors(
          this,
          // eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing
          anchorPrefix || "a"
        );
        const ctx = {
          aliasDuplicateObjects: aliasDuplicateObjects ?? true,
          keepUndefined: keepUndefined ?? false,
          onAnchor,
          onTagObj,
          replacer: _replacer,
          schema: this.schema,
          sourceObjects
        };
        const node = createNode.createNode(value, tag, ctx);
        if (flow && identity.isCollection(node))
          node.flow = true;
        setAnchors();
        return node;
      }
      /**
       * Convert a key and a value into a `Pair` using the current schema,
       * recursively wrapping all values as `Scalar` or `Collection` nodes.
       */
      createPair(key, value, options = {}) {
        const k = this.createNode(key, null, options);
        const v = this.createNode(value, null, options);
        return new Pair.Pair(k, v);
      }
      /**
       * Removes a value from the document.
       * @returns `true` if the item was found and removed.
       */
      delete(key) {
        return assertCollection(this.contents) ? this.contents.delete(key) : false;
      }
      /**
       * Removes a value from the document.
       * @returns `true` if the item was found and removed.
       */
      deleteIn(path) {
        if (Collection.isEmptyPath(path)) {
          if (this.contents == null)
            return false;
          this.contents = null;
          return true;
        }
        return assertCollection(this.contents) ? this.contents.deleteIn(path) : false;
      }
      /**
       * Returns item at `key`, or `undefined` if not found. By default unwraps
       * scalar values from their surrounding node; to disable set `keepScalar` to
       * `true` (collections are always returned intact).
       */
      get(key, keepScalar) {
        return identity.isCollection(this.contents) ? this.contents.get(key, keepScalar) : void 0;
      }
      /**
       * Returns item at `path`, or `undefined` if not found. By default unwraps
       * scalar values from their surrounding node; to disable set `keepScalar` to
       * `true` (collections are always returned intact).
       */
      getIn(path, keepScalar) {
        if (Collection.isEmptyPath(path))
          return !keepScalar && identity.isScalar(this.contents) ? this.contents.value : this.contents;
        return identity.isCollection(this.contents) ? this.contents.getIn(path, keepScalar) : void 0;
      }
      /**
       * Checks if the document includes a value with the key `key`.
       */
      has(key) {
        return identity.isCollection(this.contents) ? this.contents.has(key) : false;
      }
      /**
       * Checks if the document includes a value at `path`.
       */
      hasIn(path) {
        if (Collection.isEmptyPath(path))
          return this.contents !== void 0;
        return identity.isCollection(this.contents) ? this.contents.hasIn(path) : false;
      }
      /**
       * Sets a value in this document. For `!!set`, `value` needs to be a
       * boolean to add/remove the item from the set.
       */
      set(key, value) {
        if (this.contents == null) {
          this.contents = Collection.collectionFromPath(this.schema, [key], value);
        } else if (assertCollection(this.contents)) {
          this.contents.set(key, value);
        }
      }
      /**
       * Sets a value in this document. For `!!set`, `value` needs to be a
       * boolean to add/remove the item from the set.
       */
      setIn(path, value) {
        if (Collection.isEmptyPath(path)) {
          this.contents = value;
        } else if (this.contents == null) {
          this.contents = Collection.collectionFromPath(this.schema, Array.from(path), value);
        } else if (assertCollection(this.contents)) {
          this.contents.setIn(path, value);
        }
      }
      /**
       * Change the YAML version and schema used by the document.
       * A `null` version disables support for directives, explicit tags, anchors, and aliases.
       * It also requires the `schema` option to be given as a `Schema` instance value.
       *
       * Overrides all previously set schema options.
       */
      setSchema(version, options = {}) {
        if (typeof version === "number")
          version = String(version);
        let opt;
        switch (version) {
          case "1.1":
            if (this.directives)
              this.directives.yaml.version = "1.1";
            else
              this.directives = new directives.Directives({ version: "1.1" });
            opt = { resolveKnownTags: false, schema: "yaml-1.1" };
            break;
          case "1.2":
          case "next":
            if (this.directives)
              this.directives.yaml.version = version;
            else
              this.directives = new directives.Directives({ version });
            opt = { resolveKnownTags: true, schema: "core" };
            break;
          case null:
            if (this.directives)
              delete this.directives;
            opt = null;
            break;
          default: {
            const sv = JSON.stringify(version);
            throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${sv}`);
          }
        }
        if (options.schema instanceof Object)
          this.schema = options.schema;
        else if (opt)
          this.schema = new Schema.Schema(Object.assign(opt, options));
        else
          throw new Error(`With a null YAML version, the { schema: Schema } option is required`);
      }
      // json & jsonArg are only used from toJSON()
      toJS({ json, jsonArg, mapAsMap, maxAliasCount, onAnchor, reviver } = {}) {
        const ctx = {
          anchors: /* @__PURE__ */ new Map(),
          doc: this,
          keep: !json,
          mapAsMap: mapAsMap === true,
          mapKeyWarned: false,
          maxAliasCount: typeof maxAliasCount === "number" ? maxAliasCount : 100
        };
        const res = toJS.toJS(this.contents, jsonArg ?? "", ctx);
        if (typeof onAnchor === "function")
          for (const { count, res: res2 } of ctx.anchors.values())
            onAnchor(res2, count);
        return typeof reviver === "function" ? applyReviver.applyReviver(reviver, { "": res }, "", res) : res;
      }
      /**
       * A JSON representation of the document `contents`.
       *
       * @param jsonArg Used by `JSON.stringify` to indicate the array index or
       *   property name.
       */
      toJSON(jsonArg, onAnchor) {
        return this.toJS({ json: true, jsonArg, mapAsMap: false, onAnchor });
      }
      /** A YAML representation of the document. */
      toString(options = {}) {
        if (this.errors.length > 0)
          throw new Error("Document with errors cannot be stringified");
        if ("indent" in options && (!Number.isInteger(options.indent) || Number(options.indent) <= 0)) {
          const s = JSON.stringify(options.indent);
          throw new Error(`"indent" option must be a positive integer, not ${s}`);
        }
        return stringifyDocument.stringifyDocument(this, options);
      }
    };
    function assertCollection(contents) {
      if (identity.isCollection(contents))
        return true;
      throw new Error("Expected a YAML collection as document contents");
    }
    exports.Document = Document;
  }
});

// node_modules/yaml/dist/errors.js
var require_errors = __commonJS({
  "node_modules/yaml/dist/errors.js"(exports) {
    "use strict";
    var YAMLError = class extends Error {
      constructor(name, pos, code, message) {
        super();
        this.name = name;
        this.code = code;
        this.message = message;
        this.pos = pos;
      }
    };
    var YAMLParseError = class extends YAMLError {
      constructor(pos, code, message) {
        super("YAMLParseError", pos, code, message);
      }
    };
    var YAMLWarning = class extends YAMLError {
      constructor(pos, code, message) {
        super("YAMLWarning", pos, code, message);
      }
    };
    var prettifyError = (src, lc) => (error) => {
      if (error.pos[0] === -1)
        return;
      error.linePos = error.pos.map((pos) => lc.linePos(pos));
      const { line, col } = error.linePos[0];
      error.message += ` at line ${line}, column ${col}`;
      let ci = col - 1;
      let lineStr = src.substring(lc.lineStarts[line - 1], lc.lineStarts[line]).replace(/[\n\r]+$/, "");
      if (ci >= 60 && lineStr.length > 80) {
        const trimStart = Math.min(ci - 39, lineStr.length - 79);
        lineStr = "…" + lineStr.substring(trimStart);
        ci -= trimStart - 1;
      }
      if (lineStr.length > 80)
        lineStr = lineStr.substring(0, 79) + "…";
      if (line > 1 && /^ *$/.test(lineStr.substring(0, ci))) {
        let prev = src.substring(lc.lineStarts[line - 2], lc.lineStarts[line - 1]);
        if (prev.length > 80)
          prev = prev.substring(0, 79) + "…\n";
        lineStr = prev + lineStr;
      }
      if (/[^ ]/.test(lineStr)) {
        let count = 1;
        const end = error.linePos[1];
        if (end?.line === line && end.col > col) {
          count = Math.max(1, Math.min(end.col - col, 80 - ci));
        }
        const pointer = " ".repeat(ci) + "^".repeat(count);
        error.message += `:

${lineStr}
${pointer}
`;
      }
    };
    exports.YAMLError = YAMLError;
    exports.YAMLParseError = YAMLParseError;
    exports.YAMLWarning = YAMLWarning;
    exports.prettifyError = prettifyError;
  }
});

// node_modules/yaml/dist/compose/resolve-props.js
var require_resolve_props = __commonJS({
  "node_modules/yaml/dist/compose/resolve-props.js"(exports) {
    "use strict";
    function resolveProps(tokens, { flow, indicator, next, offset, onError, parentIndent, startOnNewline }) {
      let spaceBefore = false;
      let atNewline = startOnNewline;
      let hasSpace = startOnNewline;
      let comment = "";
      let commentSep = "";
      let hasNewline = false;
      let reqSpace = false;
      let tab = null;
      let anchor = null;
      let tag = null;
      let newlineAfterProp = null;
      let comma = null;
      let found = null;
      let start = null;
      for (const token of tokens) {
        if (reqSpace) {
          if (token.type !== "space" && token.type !== "newline" && token.type !== "comma")
            onError(token.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space");
          reqSpace = false;
        }
        if (tab) {
          if (atNewline && token.type !== "comment" && token.type !== "newline") {
            onError(tab, "TAB_AS_INDENT", "Tabs are not allowed as indentation");
          }
          tab = null;
        }
        switch (token.type) {
          case "space":
            if (!flow && (indicator !== "doc-start" || next?.type !== "flow-collection") && token.source.includes("	")) {
              tab = token;
            }
            hasSpace = true;
            break;
          case "comment": {
            if (!hasSpace)
              onError(token, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
            const cb = token.source.substring(1) || " ";
            if (!comment)
              comment = cb;
            else
              comment += commentSep + cb;
            commentSep = "";
            atNewline = false;
            break;
          }
          case "newline":
            if (atNewline) {
              if (comment)
                comment += token.source;
              else if (!found || indicator !== "seq-item-ind")
                spaceBefore = true;
            } else
              commentSep += token.source;
            atNewline = true;
            hasNewline = true;
            if (anchor || tag)
              newlineAfterProp = token;
            hasSpace = true;
            break;
          case "anchor":
            if (anchor)
              onError(token, "MULTIPLE_ANCHORS", "A node can have at most one anchor");
            if (token.source.endsWith(":"))
              onError(token.offset + token.source.length - 1, "BAD_ALIAS", "Anchor ending in : is ambiguous", true);
            anchor = token;
            start ?? (start = token.offset);
            atNewline = false;
            hasSpace = false;
            reqSpace = true;
            break;
          case "tag": {
            if (tag)
              onError(token, "MULTIPLE_TAGS", "A node can have at most one tag");
            tag = token;
            start ?? (start = token.offset);
            atNewline = false;
            hasSpace = false;
            reqSpace = true;
            break;
          }
          case indicator:
            if (anchor || tag)
              onError(token, "BAD_PROP_ORDER", `Anchors and tags must be after the ${token.source} indicator`);
            if (found)
              onError(token, "UNEXPECTED_TOKEN", `Unexpected ${token.source} in ${flow ?? "collection"}`);
            found = token;
            atNewline = indicator === "seq-item-ind" || indicator === "explicit-key-ind";
            hasSpace = false;
            break;
          case "comma":
            if (flow) {
              if (comma)
                onError(token, "UNEXPECTED_TOKEN", `Unexpected , in ${flow}`);
              comma = token;
              atNewline = false;
              hasSpace = false;
              break;
            }
          // else fallthrough
          default:
            onError(token, "UNEXPECTED_TOKEN", `Unexpected ${token.type} token`);
            atNewline = false;
            hasSpace = false;
        }
      }
      const last = tokens[tokens.length - 1];
      const end = last ? last.offset + last.source.length : offset;
      if (reqSpace && next && next.type !== "space" && next.type !== "newline" && next.type !== "comma" && (next.type !== "scalar" || next.source !== "")) {
        onError(next.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space");
      }
      if (tab && (atNewline && tab.indent <= parentIndent || next?.type === "block-map" || next?.type === "block-seq"))
        onError(tab, "TAB_AS_INDENT", "Tabs are not allowed as indentation");
      return {
        comma,
        found,
        spaceBefore,
        comment,
        hasNewline,
        anchor,
        tag,
        newlineAfterProp,
        end,
        start: start ?? end
      };
    }
    exports.resolveProps = resolveProps;
  }
});

// node_modules/yaml/dist/compose/util-contains-newline.js
var require_util_contains_newline = __commonJS({
  "node_modules/yaml/dist/compose/util-contains-newline.js"(exports) {
    "use strict";
    function containsNewline(key) {
      if (!key)
        return null;
      switch (key.type) {
        case "alias":
        case "scalar":
        case "double-quoted-scalar":
        case "single-quoted-scalar":
          if (key.source.includes("\n"))
            return true;
          if (key.end) {
            for (const st of key.end)
              if (st.type === "newline")
                return true;
          }
          return false;
        case "flow-collection":
          for (const it of key.items) {
            for (const st of it.start)
              if (st.type === "newline")
                return true;
            if (it.sep) {
              for (const st of it.sep)
                if (st.type === "newline")
                  return true;
            }
            if (containsNewline(it.key) || containsNewline(it.value))
              return true;
          }
          return false;
        default:
          return true;
      }
    }
    exports.containsNewline = containsNewline;
  }
});

// node_modules/yaml/dist/compose/util-flow-indent-check.js
var require_util_flow_indent_check = __commonJS({
  "node_modules/yaml/dist/compose/util-flow-indent-check.js"(exports) {
    "use strict";
    var utilContainsNewline = require_util_contains_newline();
    function flowIndentCheck(indent, fc, onError) {
      if (fc?.type === "flow-collection") {
        const end = fc.end[0];
        if (end.indent === indent && (end.source === "]" || end.source === "}") && utilContainsNewline.containsNewline(fc)) {
          const msg = "Flow end indicator should be more indented than parent";
          onError(end, "BAD_INDENT", msg, true);
        }
      }
    }
    exports.flowIndentCheck = flowIndentCheck;
  }
});

// node_modules/yaml/dist/compose/util-map-includes.js
var require_util_map_includes = __commonJS({
  "node_modules/yaml/dist/compose/util-map-includes.js"(exports) {
    "use strict";
    var identity = require_identity();
    function mapIncludes(ctx, items2, search) {
      const { uniqueKeys } = ctx.options;
      if (uniqueKeys === false)
        return false;
      const isEqual = typeof uniqueKeys === "function" ? uniqueKeys : (a, b) => a === b || identity.isScalar(a) && identity.isScalar(b) && a.value === b.value;
      return items2.some((pair) => isEqual(pair.key, search));
    }
    exports.mapIncludes = mapIncludes;
  }
});

// node_modules/yaml/dist/compose/resolve-block-map.js
var require_resolve_block_map = __commonJS({
  "node_modules/yaml/dist/compose/resolve-block-map.js"(exports) {
    "use strict";
    var Pair = require_Pair();
    var YAMLMap = require_YAMLMap();
    var resolveProps = require_resolve_props();
    var utilContainsNewline = require_util_contains_newline();
    var utilFlowIndentCheck = require_util_flow_indent_check();
    var utilMapIncludes = require_util_map_includes();
    var startColMsg = "All mapping items must start at the same column";
    function resolveBlockMap({ composeNode, composeEmptyNode }, ctx, bm, onError, tag) {
      const NodeClass = tag?.nodeClass ?? YAMLMap.YAMLMap;
      const map = new NodeClass(ctx.schema);
      if (ctx.atRoot)
        ctx.atRoot = false;
      let offset = bm.offset;
      let commentEnd = null;
      for (const collItem of bm.items) {
        const { start, key, sep, value } = collItem;
        const keyProps = resolveProps.resolveProps(start, {
          indicator: "explicit-key-ind",
          next: key ?? sep?.[0],
          offset,
          onError,
          parentIndent: bm.indent,
          startOnNewline: true
        });
        const implicitKey = !keyProps.found;
        if (implicitKey) {
          if (key) {
            if (key.type === "block-seq")
              onError(offset, "BLOCK_AS_IMPLICIT_KEY", "A block sequence may not be used as an implicit map key");
            else if ("indent" in key && key.indent !== bm.indent)
              onError(offset, "BAD_INDENT", startColMsg);
          }
          if (!keyProps.anchor && !keyProps.tag && !sep) {
            commentEnd = keyProps.end;
            if (keyProps.comment) {
              if (map.comment)
                map.comment += "\n" + keyProps.comment;
              else
                map.comment = keyProps.comment;
            }
            continue;
          }
          if (keyProps.newlineAfterProp || utilContainsNewline.containsNewline(key)) {
            onError(key ?? start[start.length - 1], "MULTILINE_IMPLICIT_KEY", "Implicit keys need to be on a single line");
          }
        } else if (keyProps.found?.indent !== bm.indent) {
          onError(offset, "BAD_INDENT", startColMsg);
        }
        ctx.atKey = true;
        const keyStart = keyProps.end;
        const keyNode = key ? composeNode(ctx, key, keyProps, onError) : composeEmptyNode(ctx, keyStart, start, null, keyProps, onError);
        if (ctx.schema.compat)
          utilFlowIndentCheck.flowIndentCheck(bm.indent, key, onError);
        ctx.atKey = false;
        if (utilMapIncludes.mapIncludes(ctx, map.items, keyNode))
          onError(keyStart, "DUPLICATE_KEY", "Map keys must be unique");
        const valueProps = resolveProps.resolveProps(sep ?? [], {
          indicator: "map-value-ind",
          next: value,
          offset: keyNode.range[2],
          onError,
          parentIndent: bm.indent,
          startOnNewline: !key || key.type === "block-scalar"
        });
        offset = valueProps.end;
        if (valueProps.found) {
          if (implicitKey) {
            if (value?.type === "block-map" && !valueProps.hasNewline)
              onError(offset, "BLOCK_AS_IMPLICIT_KEY", "Nested mappings are not allowed in compact mappings");
            if (ctx.options.strict && keyProps.start < valueProps.found.offset - 1024)
              onError(keyNode.range, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit block mapping key");
          }
          const valueNode = value ? composeNode(ctx, value, valueProps, onError) : composeEmptyNode(ctx, offset, sep, null, valueProps, onError);
          if (ctx.schema.compat)
            utilFlowIndentCheck.flowIndentCheck(bm.indent, value, onError);
          offset = valueNode.range[2];
          const pair = new Pair.Pair(keyNode, valueNode);
          if (ctx.options.keepSourceTokens)
            pair.srcToken = collItem;
          map.items.push(pair);
        } else {
          if (implicitKey)
            onError(keyNode.range, "MISSING_CHAR", "Implicit map keys need to be followed by map values");
          if (valueProps.comment) {
            if (keyNode.comment)
              keyNode.comment += "\n" + valueProps.comment;
            else
              keyNode.comment = valueProps.comment;
          }
          const pair = new Pair.Pair(keyNode);
          if (ctx.options.keepSourceTokens)
            pair.srcToken = collItem;
          map.items.push(pair);
        }
      }
      if (commentEnd && commentEnd < offset)
        onError(commentEnd, "IMPOSSIBLE", "Map comment with trailing content");
      map.range = [bm.offset, offset, commentEnd ?? offset];
      return map;
    }
    exports.resolveBlockMap = resolveBlockMap;
  }
});

// node_modules/yaml/dist/compose/resolve-block-seq.js
var require_resolve_block_seq = __commonJS({
  "node_modules/yaml/dist/compose/resolve-block-seq.js"(exports) {
    "use strict";
    var YAMLSeq = require_YAMLSeq();
    var resolveProps = require_resolve_props();
    var utilFlowIndentCheck = require_util_flow_indent_check();
    function resolveBlockSeq({ composeNode, composeEmptyNode }, ctx, bs, onError, tag) {
      const NodeClass = tag?.nodeClass ?? YAMLSeq.YAMLSeq;
      const seq = new NodeClass(ctx.schema);
      if (ctx.atRoot)
        ctx.atRoot = false;
      if (ctx.atKey)
        ctx.atKey = false;
      let offset = bs.offset;
      let commentEnd = null;
      for (const { start, value } of bs.items) {
        const props = resolveProps.resolveProps(start, {
          indicator: "seq-item-ind",
          next: value,
          offset,
          onError,
          parentIndent: bs.indent,
          startOnNewline: true
        });
        if (!props.found) {
          if (props.anchor || props.tag || value) {
            if (value?.type === "block-seq")
              onError(props.end, "BAD_INDENT", "All sequence items must start at the same column");
            else
              onError(offset, "MISSING_CHAR", "Sequence item without - indicator");
          } else {
            commentEnd = props.end;
            if (props.comment)
              seq.comment = props.comment;
            continue;
          }
        }
        const node = value ? composeNode(ctx, value, props, onError) : composeEmptyNode(ctx, props.end, start, null, props, onError);
        if (ctx.schema.compat)
          utilFlowIndentCheck.flowIndentCheck(bs.indent, value, onError);
        offset = node.range[2];
        seq.items.push(node);
      }
      seq.range = [bs.offset, offset, commentEnd ?? offset];
      return seq;
    }
    exports.resolveBlockSeq = resolveBlockSeq;
  }
});

// node_modules/yaml/dist/compose/resolve-end.js
var require_resolve_end = __commonJS({
  "node_modules/yaml/dist/compose/resolve-end.js"(exports) {
    "use strict";
    function resolveEnd(end, offset, reqSpace, onError) {
      let comment = "";
      if (end) {
        let hasSpace = false;
        let sep = "";
        for (const token of end) {
          const { source, type } = token;
          switch (type) {
            case "space":
              hasSpace = true;
              break;
            case "comment": {
              if (reqSpace && !hasSpace)
                onError(token, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
              const cb = source.substring(1) || " ";
              if (!comment)
                comment = cb;
              else
                comment += sep + cb;
              sep = "";
              break;
            }
            case "newline":
              if (comment)
                sep += source;
              hasSpace = true;
              break;
            default:
              onError(token, "UNEXPECTED_TOKEN", `Unexpected ${type} at node end`);
          }
          offset += source.length;
        }
      }
      return { comment, offset };
    }
    exports.resolveEnd = resolveEnd;
  }
});

// node_modules/yaml/dist/compose/resolve-flow-collection.js
var require_resolve_flow_collection = __commonJS({
  "node_modules/yaml/dist/compose/resolve-flow-collection.js"(exports) {
    "use strict";
    var identity = require_identity();
    var Pair = require_Pair();
    var YAMLMap = require_YAMLMap();
    var YAMLSeq = require_YAMLSeq();
    var resolveEnd = require_resolve_end();
    var resolveProps = require_resolve_props();
    var utilContainsNewline = require_util_contains_newline();
    var utilMapIncludes = require_util_map_includes();
    var blockMsg = "Block collections are not allowed within flow collections";
    var isBlock = (token) => token && (token.type === "block-map" || token.type === "block-seq");
    function resolveFlowCollection({ composeNode, composeEmptyNode }, ctx, fc, onError, tag) {
      const isMap2 = fc.start.source === "{";
      const fcName = isMap2 ? "flow map" : "flow sequence";
      const NodeClass = tag?.nodeClass ?? (isMap2 ? YAMLMap.YAMLMap : YAMLSeq.YAMLSeq);
      const coll = new NodeClass(ctx.schema);
      coll.flow = true;
      const atRoot = ctx.atRoot;
      if (atRoot)
        ctx.atRoot = false;
      if (ctx.atKey)
        ctx.atKey = false;
      let offset = fc.offset + fc.start.source.length;
      for (let i = 0; i < fc.items.length; ++i) {
        const collItem = fc.items[i];
        const { start, key, sep, value } = collItem;
        const props = resolveProps.resolveProps(start, {
          flow: fcName,
          indicator: "explicit-key-ind",
          next: key ?? sep?.[0],
          offset,
          onError,
          parentIndent: fc.indent,
          startOnNewline: false
        });
        if (!props.found) {
          if (!props.anchor && !props.tag && !sep && !value) {
            if (i === 0 && props.comma)
              onError(props.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${fcName}`);
            else if (i < fc.items.length - 1)
              onError(props.start, "UNEXPECTED_TOKEN", `Unexpected empty item in ${fcName}`);
            if (props.comment) {
              if (coll.comment)
                coll.comment += "\n" + props.comment;
              else
                coll.comment = props.comment;
            }
            offset = props.end;
            continue;
          }
          if (!isMap2 && ctx.options.strict && utilContainsNewline.containsNewline(key))
            onError(
              key,
              // checked by containsNewline()
              "MULTILINE_IMPLICIT_KEY",
              "Implicit keys of flow sequence pairs need to be on a single line"
            );
        }
        if (i === 0) {
          if (props.comma)
            onError(props.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${fcName}`);
        } else {
          if (!props.comma)
            onError(props.start, "MISSING_CHAR", `Missing , between ${fcName} items`);
          if (props.comment) {
            let prevItemComment = "";
            loop: for (const st of start) {
              switch (st.type) {
                case "comma":
                case "space":
                  break;
                case "comment":
                  prevItemComment = st.source.substring(1);
                  break loop;
                default:
                  break loop;
              }
            }
            if (prevItemComment) {
              let prev = coll.items[coll.items.length - 1];
              if (identity.isPair(prev))
                prev = prev.value ?? prev.key;
              if (prev.comment)
                prev.comment += "\n" + prevItemComment;
              else
                prev.comment = prevItemComment;
              props.comment = props.comment.substring(prevItemComment.length + 1);
            }
          }
        }
        if (!isMap2 && !sep && !props.found) {
          const valueNode = value ? composeNode(ctx, value, props, onError) : composeEmptyNode(ctx, props.end, sep, null, props, onError);
          coll.items.push(valueNode);
          offset = valueNode.range[2];
          if (isBlock(value))
            onError(valueNode.range, "BLOCK_IN_FLOW", blockMsg);
        } else {
          ctx.atKey = true;
          const keyStart = props.end;
          const keyNode = key ? composeNode(ctx, key, props, onError) : composeEmptyNode(ctx, keyStart, start, null, props, onError);
          if (isBlock(key))
            onError(keyNode.range, "BLOCK_IN_FLOW", blockMsg);
          ctx.atKey = false;
          const valueProps = resolveProps.resolveProps(sep ?? [], {
            flow: fcName,
            indicator: "map-value-ind",
            next: value,
            offset: keyNode.range[2],
            onError,
            parentIndent: fc.indent,
            startOnNewline: false
          });
          if (valueProps.found) {
            if (!isMap2 && !props.found && ctx.options.strict) {
              if (sep)
                for (const st of sep) {
                  if (st === valueProps.found)
                    break;
                  if (st.type === "newline") {
                    onError(st, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
                    break;
                  }
                }
              if (props.start < valueProps.found.offset - 1024)
                onError(valueProps.found, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit flow sequence key");
            }
          } else if (value) {
            if ("source" in value && value.source?.[0] === ":")
              onError(value, "MISSING_CHAR", `Missing space after : in ${fcName}`);
            else
              onError(valueProps.start, "MISSING_CHAR", `Missing , or : between ${fcName} items`);
          }
          const valueNode = value ? composeNode(ctx, value, valueProps, onError) : valueProps.found ? composeEmptyNode(ctx, valueProps.end, sep, null, valueProps, onError) : null;
          if (valueNode) {
            if (isBlock(value))
              onError(valueNode.range, "BLOCK_IN_FLOW", blockMsg);
          } else if (valueProps.comment) {
            if (keyNode.comment)
              keyNode.comment += "\n" + valueProps.comment;
            else
              keyNode.comment = valueProps.comment;
          }
          const pair = new Pair.Pair(keyNode, valueNode);
          if (ctx.options.keepSourceTokens)
            pair.srcToken = collItem;
          if (isMap2) {
            const map = coll;
            if (utilMapIncludes.mapIncludes(ctx, map.items, keyNode))
              onError(keyStart, "DUPLICATE_KEY", "Map keys must be unique");
            map.items.push(pair);
          } else {
            const map = new YAMLMap.YAMLMap(ctx.schema);
            map.flow = true;
            map.items.push(pair);
            const endRange = (valueNode ?? keyNode).range;
            map.range = [keyNode.range[0], endRange[1], endRange[2]];
            coll.items.push(map);
          }
          offset = valueNode ? valueNode.range[2] : valueProps.end;
        }
      }
      const expectedEnd = isMap2 ? "}" : "]";
      const [ce, ...ee] = fc.end;
      let cePos = offset;
      if (ce?.source === expectedEnd)
        cePos = ce.offset + ce.source.length;
      else {
        const name = fcName[0].toUpperCase() + fcName.substring(1);
        const msg = atRoot ? `${name} must end with a ${expectedEnd}` : `${name} in block collection must be sufficiently indented and end with a ${expectedEnd}`;
        onError(offset, atRoot ? "MISSING_CHAR" : "BAD_INDENT", msg);
        if (ce && ce.source.length !== 1)
          ee.unshift(ce);
      }
      if (ee.length > 0) {
        const end = resolveEnd.resolveEnd(ee, cePos, ctx.options.strict, onError);
        if (end.comment) {
          if (coll.comment)
            coll.comment += "\n" + end.comment;
          else
            coll.comment = end.comment;
        }
        coll.range = [fc.offset, cePos, end.offset];
      } else {
        coll.range = [fc.offset, cePos, cePos];
      }
      return coll;
    }
    exports.resolveFlowCollection = resolveFlowCollection;
  }
});

// node_modules/yaml/dist/compose/compose-collection.js
var require_compose_collection = __commonJS({
  "node_modules/yaml/dist/compose/compose-collection.js"(exports) {
    "use strict";
    var identity = require_identity();
    var Scalar2 = require_Scalar();
    var YAMLMap = require_YAMLMap();
    var YAMLSeq = require_YAMLSeq();
    var resolveBlockMap = require_resolve_block_map();
    var resolveBlockSeq = require_resolve_block_seq();
    var resolveFlowCollection = require_resolve_flow_collection();
    function resolveCollection(CN, ctx, token, onError, tagName, tag) {
      const coll = token.type === "block-map" ? resolveBlockMap.resolveBlockMap(CN, ctx, token, onError, tag) : token.type === "block-seq" ? resolveBlockSeq.resolveBlockSeq(CN, ctx, token, onError, tag) : resolveFlowCollection.resolveFlowCollection(CN, ctx, token, onError, tag);
      const Coll = coll.constructor;
      if (tagName === "!" || tagName === Coll.tagName) {
        coll.tag = Coll.tagName;
        return coll;
      }
      if (tagName)
        coll.tag = tagName;
      return coll;
    }
    function composeCollection(CN, ctx, token, props, onError) {
      const tagToken = props.tag;
      const tagName = !tagToken ? null : ctx.directives.tagName(tagToken.source, (msg) => onError(tagToken, "TAG_RESOLVE_FAILED", msg));
      if (token.type === "block-seq") {
        const { anchor, newlineAfterProp: nl } = props;
        const lastProp = anchor && tagToken ? anchor.offset > tagToken.offset ? anchor : tagToken : anchor ?? tagToken;
        if (lastProp && (!nl || nl.offset < lastProp.offset)) {
          const message = "Missing newline after block sequence props";
          onError(lastProp, "MISSING_CHAR", message);
        }
      }
      const expType = token.type === "block-map" ? "map" : token.type === "block-seq" ? "seq" : token.start.source === "{" ? "map" : "seq";
      if (!tagToken || !tagName || tagName === "!" || tagName === YAMLMap.YAMLMap.tagName && expType === "map" || tagName === YAMLSeq.YAMLSeq.tagName && expType === "seq") {
        return resolveCollection(CN, ctx, token, onError, tagName);
      }
      let tag = ctx.schema.tags.find((t) => t.tag === tagName && t.collection === expType);
      if (!tag) {
        const kt = ctx.schema.knownTags[tagName];
        if (kt?.collection === expType) {
          ctx.schema.tags.push(Object.assign({}, kt, { default: false }));
          tag = kt;
        } else {
          if (kt) {
            onError(tagToken, "BAD_COLLECTION_TYPE", `${kt.tag} used for ${expType} collection, but expects ${kt.collection ?? "scalar"}`, true);
          } else {
            onError(tagToken, "TAG_RESOLVE_FAILED", `Unresolved tag: ${tagName}`, true);
          }
          return resolveCollection(CN, ctx, token, onError, tagName);
        }
      }
      const coll = resolveCollection(CN, ctx, token, onError, tagName, tag);
      const res = tag.resolve?.(coll, (msg) => onError(tagToken, "TAG_RESOLVE_FAILED", msg), ctx.options) ?? coll;
      const node = identity.isNode(res) ? res : new Scalar2.Scalar(res);
      node.range = coll.range;
      node.tag = tagName;
      if (tag?.format)
        node.format = tag.format;
      return node;
    }
    exports.composeCollection = composeCollection;
  }
});

// node_modules/yaml/dist/compose/resolve-block-scalar.js
var require_resolve_block_scalar = __commonJS({
  "node_modules/yaml/dist/compose/resolve-block-scalar.js"(exports) {
    "use strict";
    var Scalar2 = require_Scalar();
    function resolveBlockScalar(ctx, scalar, onError) {
      const start = scalar.offset;
      const header = parseBlockScalarHeader(scalar, ctx.options.strict, onError);
      if (!header)
        return { value: "", type: null, comment: "", range: [start, start, start] };
      const type = header.mode === ">" ? Scalar2.Scalar.BLOCK_FOLDED : Scalar2.Scalar.BLOCK_LITERAL;
      const lines = scalar.source ? splitLines(scalar.source) : [];
      let chompStart = lines.length;
      for (let i = lines.length - 1; i >= 0; --i) {
        const content = lines[i][1];
        if (content === "" || content === "\r")
          chompStart = i;
        else
          break;
      }
      if (chompStart === 0) {
        const value2 = header.chomp === "+" && lines.length > 0 ? "\n".repeat(Math.max(1, lines.length - 1)) : "";
        let end2 = start + header.length;
        if (scalar.source)
          end2 += scalar.source.length;
        return { value: value2, type, comment: header.comment, range: [start, end2, end2] };
      }
      let trimIndent = scalar.indent + header.indent;
      let offset = scalar.offset + header.length;
      let contentStart = 0;
      for (let i = 0; i < chompStart; ++i) {
        const [indent, content] = lines[i];
        if (content === "" || content === "\r") {
          if (header.indent === 0 && indent.length > trimIndent)
            trimIndent = indent.length;
        } else {
          if (indent.length < trimIndent) {
            const message = "Block scalars with more-indented leading empty lines must use an explicit indentation indicator";
            onError(offset + indent.length, "MISSING_CHAR", message);
          }
          if (header.indent === 0)
            trimIndent = indent.length;
          contentStart = i;
          if (trimIndent === 0 && !ctx.atRoot) {
            const message = "Block scalar values in collections must be indented";
            onError(offset, "BAD_INDENT", message);
          }
          break;
        }
        offset += indent.length + content.length + 1;
      }
      for (let i = lines.length - 1; i >= chompStart; --i) {
        if (lines[i][0].length > trimIndent)
          chompStart = i + 1;
      }
      let value = "";
      let sep = "";
      let prevMoreIndented = false;
      for (let i = 0; i < contentStart; ++i)
        value += lines[i][0].slice(trimIndent) + "\n";
      for (let i = contentStart; i < chompStart; ++i) {
        let [indent, content] = lines[i];
        offset += indent.length + content.length + 1;
        const crlf = content[content.length - 1] === "\r";
        if (crlf)
          content = content.slice(0, -1);
        if (content && indent.length < trimIndent) {
          const src = header.indent ? "explicit indentation indicator" : "first line";
          const message = `Block scalar lines must not be less indented than their ${src}`;
          onError(offset - content.length - (crlf ? 2 : 1), "BAD_INDENT", message);
          indent = "";
        }
        if (type === Scalar2.Scalar.BLOCK_LITERAL) {
          value += sep + indent.slice(trimIndent) + content;
          sep = "\n";
        } else if (indent.length > trimIndent || content[0] === "	") {
          if (sep === " ")
            sep = "\n";
          else if (!prevMoreIndented && sep === "\n")
            sep = "\n\n";
          value += sep + indent.slice(trimIndent) + content;
          sep = "\n";
          prevMoreIndented = true;
        } else if (content === "") {
          if (sep === "\n")
            value += "\n";
          else
            sep = "\n";
        } else {
          value += sep + content;
          sep = " ";
          prevMoreIndented = false;
        }
      }
      switch (header.chomp) {
        case "-":
          break;
        case "+":
          for (let i = chompStart; i < lines.length; ++i)
            value += "\n" + lines[i][0].slice(trimIndent);
          if (value[value.length - 1] !== "\n")
            value += "\n";
          break;
        default:
          value += "\n";
      }
      const end = start + header.length + scalar.source.length;
      return { value, type, comment: header.comment, range: [start, end, end] };
    }
    function parseBlockScalarHeader({ offset, props }, strict, onError) {
      if (props[0].type !== "block-scalar-header") {
        onError(props[0], "IMPOSSIBLE", "Block scalar header not found");
        return null;
      }
      const { source } = props[0];
      const mode = source[0];
      let indent = 0;
      let chomp = "";
      let error = -1;
      for (let i = 1; i < source.length; ++i) {
        const ch = source[i];
        if (!chomp && (ch === "-" || ch === "+"))
          chomp = ch;
        else {
          const n = Number(ch);
          if (!indent && n)
            indent = n;
          else if (error === -1)
            error = offset + i;
        }
      }
      if (error !== -1)
        onError(error, "UNEXPECTED_TOKEN", `Block scalar header includes extra characters: ${source}`);
      let hasSpace = false;
      let comment = "";
      let length = source.length;
      for (let i = 1; i < props.length; ++i) {
        const token = props[i];
        switch (token.type) {
          case "space":
            hasSpace = true;
          // fallthrough
          case "newline":
            length += token.source.length;
            break;
          case "comment":
            if (strict && !hasSpace) {
              const message = "Comments must be separated from other tokens by white space characters";
              onError(token, "MISSING_CHAR", message);
            }
            length += token.source.length;
            comment = token.source.substring(1);
            break;
          case "error":
            onError(token, "UNEXPECTED_TOKEN", token.message);
            length += token.source.length;
            break;
          /* istanbul ignore next should not happen */
          default: {
            const message = `Unexpected token in block scalar header: ${token.type}`;
            onError(token, "UNEXPECTED_TOKEN", message);
            const ts = token.source;
            if (ts && typeof ts === "string")
              length += ts.length;
          }
        }
      }
      return { mode, indent, chomp, comment, length };
    }
    function splitLines(source) {
      const split = source.split(/\n( *)/);
      const first = split[0];
      const m = first.match(/^( *)/);
      const line0 = m?.[1] ? [m[1], first.slice(m[1].length)] : ["", first];
      const lines = [line0];
      for (let i = 1; i < split.length; i += 2)
        lines.push([split[i], split[i + 1]]);
      return lines;
    }
    exports.resolveBlockScalar = resolveBlockScalar;
  }
});

// node_modules/yaml/dist/compose/resolve-flow-scalar.js
var require_resolve_flow_scalar = __commonJS({
  "node_modules/yaml/dist/compose/resolve-flow-scalar.js"(exports) {
    "use strict";
    var Scalar2 = require_Scalar();
    var resolveEnd = require_resolve_end();
    function resolveFlowScalar(scalar, strict, onError) {
      const { offset, type, source, end } = scalar;
      let _type;
      let value;
      const _onError = (rel, code, msg) => onError(offset + rel, code, msg);
      switch (type) {
        case "scalar":
          _type = Scalar2.Scalar.PLAIN;
          value = plainValue(source, _onError);
          break;
        case "single-quoted-scalar":
          _type = Scalar2.Scalar.QUOTE_SINGLE;
          value = singleQuotedValue(source, _onError);
          break;
        case "double-quoted-scalar":
          _type = Scalar2.Scalar.QUOTE_DOUBLE;
          value = doubleQuotedValue(source, _onError);
          break;
        /* istanbul ignore next should not happen */
        default:
          onError(scalar, "UNEXPECTED_TOKEN", `Expected a flow scalar value, but found: ${type}`);
          return {
            value: "",
            type: null,
            comment: "",
            range: [offset, offset + source.length, offset + source.length]
          };
      }
      const valueEnd = offset + source.length;
      const re = resolveEnd.resolveEnd(end, valueEnd, strict, onError);
      return {
        value,
        type: _type,
        comment: re.comment,
        range: [offset, valueEnd, re.offset]
      };
    }
    function plainValue(source, onError) {
      let badChar = "";
      switch (source[0]) {
        /* istanbul ignore next should not happen */
        case "	":
          badChar = "a tab character";
          break;
        case ",":
          badChar = "flow indicator character ,";
          break;
        case "%":
          badChar = "directive indicator character %";
          break;
        case "|":
        case ">": {
          badChar = `block scalar indicator ${source[0]}`;
          break;
        }
        case "@":
        case "`": {
          badChar = `reserved character ${source[0]}`;
          break;
        }
      }
      if (badChar)
        onError(0, "BAD_SCALAR_START", `Plain value cannot start with ${badChar}`);
      return unfoldLines(source);
    }
    function singleQuotedValue(source, onError) {
      if (source[source.length - 1] !== "'" || source.length === 1)
        onError(source.length, "MISSING_CHAR", "Missing closing 'quote");
      return unfoldLines(source.slice(1, -1)).replace(/''/g, "'");
    }
    function unfoldLines(source) {
      const line = /(.*?)\r?\n/sy;
      let match = line.exec(source);
      if (!match)
        return source;
      let trimEnd, trimBoth;
      try {
        trimEnd = new RegExp("(?<![ 	])[ 	]+$");
        trimBoth = new RegExp("^[ 	]+|(?<![ 	])[ 	]+$", "g");
      } catch {
        trimEnd = /[ \t]+$/;
        trimBoth = /^[ \t]+|[ \t]+$/g;
      }
      let res = match[1].replace(trimEnd, "");
      let sep = " ";
      let pos = line.lastIndex;
      while (match = line.exec(source)) {
        const lm = match[1].replace(trimBoth, "");
        if (lm === "") {
          if (sep === "\n")
            res += sep;
          else
            sep = "\n";
        } else {
          res += sep + lm;
          sep = " ";
        }
        pos = line.lastIndex;
      }
      const last = /[ \t]*(.*)/sy;
      last.lastIndex = pos;
      match = last.exec(source);
      return res + sep + (match?.[1] ?? "");
    }
    function doubleQuotedValue(source, onError) {
      let res = "";
      for (let i = 1; i < source.length - 1; ++i) {
        const ch = source[i];
        if (ch === "\r" && source[i + 1] === "\n")
          continue;
        if (ch === "\n") {
          const { fold, offset } = foldNewline(source, i);
          res += fold;
          i = offset;
        } else if (ch === "\\") {
          let next = source[++i];
          const cc = escapeCodes[next];
          if (cc)
            res += cc;
          else if (next === "\n") {
            next = source[i + 1];
            while (next === " " || next === "	")
              next = source[++i + 1];
          } else if (next === "\r" && source[i + 1] === "\n") {
            next = source[++i + 1];
            while (next === " " || next === "	")
              next = source[++i + 1];
          } else if (next === "x" || next === "u" || next === "U") {
            const length = next === "x" ? 2 : next === "u" ? 4 : 8;
            res += parseCharCode(source, i + 1, length, onError);
            i += length;
          } else {
            const raw = source.substr(i - 1, 2);
            onError(i - 1, "BAD_DQ_ESCAPE", `Invalid escape sequence ${raw}`);
            res += raw;
          }
        } else if (ch === " " || ch === "	") {
          const wsStart = i;
          let next = source[i + 1];
          while (next === " " || next === "	")
            next = source[++i + 1];
          if (next !== "\n" && !(next === "\r" && source[i + 2] === "\n"))
            res += i > wsStart ? source.slice(wsStart, i + 1) : ch;
        } else {
          res += ch;
        }
      }
      if (source[source.length - 1] !== '"' || source.length === 1)
        onError(source.length, "MISSING_CHAR", 'Missing closing "quote');
      return res;
    }
    function foldNewline(source, offset) {
      let fold = "";
      let ch = source[offset + 1];
      while (ch === " " || ch === "	" || ch === "\n" || ch === "\r") {
        if (ch === "\r" && source[offset + 2] !== "\n")
          break;
        if (ch === "\n")
          fold += "\n";
        offset += 1;
        ch = source[offset + 1];
      }
      if (!fold)
        fold = " ";
      return { fold, offset };
    }
    var escapeCodes = {
      "0": "\0",
      // null character
      a: "\x07",
      // bell character
      b: "\b",
      // backspace
      e: "\x1B",
      // escape character
      f: "\f",
      // form feed
      n: "\n",
      // line feed
      r: "\r",
      // carriage return
      t: "	",
      // horizontal tab
      v: "\v",
      // vertical tab
      N: "",
      // Unicode next line
      _: " ",
      // Unicode non-breaking space
      L: "\u2028",
      // Unicode line separator
      P: "\u2029",
      // Unicode paragraph separator
      " ": " ",
      '"': '"',
      "/": "/",
      "\\": "\\",
      "	": "	"
    };
    function parseCharCode(source, offset, length, onError) {
      const cc = source.substr(offset, length);
      const ok = cc.length === length && /^[0-9a-fA-F]+$/.test(cc);
      const code = ok ? parseInt(cc, 16) : NaN;
      try {
        return String.fromCodePoint(code);
      } catch {
        const raw = source.substr(offset - 2, length + 2);
        onError(offset - 2, "BAD_DQ_ESCAPE", `Invalid escape sequence ${raw}`);
        return raw;
      }
    }
    exports.resolveFlowScalar = resolveFlowScalar;
  }
});

// node_modules/yaml/dist/compose/compose-scalar.js
var require_compose_scalar = __commonJS({
  "node_modules/yaml/dist/compose/compose-scalar.js"(exports) {
    "use strict";
    var identity = require_identity();
    var Scalar2 = require_Scalar();
    var resolveBlockScalar = require_resolve_block_scalar();
    var resolveFlowScalar = require_resolve_flow_scalar();
    function composeScalar(ctx, token, tagToken, onError) {
      const { value, type, comment, range } = token.type === "block-scalar" ? resolveBlockScalar.resolveBlockScalar(ctx, token, onError) : resolveFlowScalar.resolveFlowScalar(token, ctx.options.strict, onError);
      const tagName = tagToken ? ctx.directives.tagName(tagToken.source, (msg) => onError(tagToken, "TAG_RESOLVE_FAILED", msg)) : null;
      let tag;
      if (ctx.options.stringKeys && ctx.atKey) {
        tag = ctx.schema[identity.SCALAR];
      } else if (tagName)
        tag = findScalarTagByName(ctx.schema, value, tagName, tagToken, onError);
      else if (token.type === "scalar")
        tag = findScalarTagByTest(ctx, value, token, onError);
      else
        tag = ctx.schema[identity.SCALAR];
      let scalar;
      try {
        const res = tag.resolve(value, (msg) => onError(tagToken ?? token, "TAG_RESOLVE_FAILED", msg), ctx.options);
        scalar = identity.isScalar(res) ? res : new Scalar2.Scalar(res);
      } catch (error) {
        const msg = error instanceof Error ? error.message : String(error);
        onError(tagToken ?? token, "TAG_RESOLVE_FAILED", msg);
        scalar = new Scalar2.Scalar(value);
      }
      scalar.range = range;
      scalar.source = value;
      if (type)
        scalar.type = type;
      if (tagName)
        scalar.tag = tagName;
      if (tag.format)
        scalar.format = tag.format;
      if (comment)
        scalar.comment = comment;
      return scalar;
    }
    function findScalarTagByName(schema, value, tagName, tagToken, onError) {
      if (tagName === "!")
        return schema[identity.SCALAR];
      const matchWithTest = [];
      for (const tag of schema.tags) {
        if (!tag.collection && tag.tag === tagName) {
          if (tag.default && tag.test)
            matchWithTest.push(tag);
          else
            return tag;
        }
      }
      for (const tag of matchWithTest)
        if (tag.test?.test(value))
          return tag;
      const kt = schema.knownTags[tagName];
      if (kt && !kt.collection) {
        schema.tags.push(Object.assign({}, kt, { default: false, test: void 0 }));
        return kt;
      }
      onError(tagToken, "TAG_RESOLVE_FAILED", `Unresolved tag: ${tagName}`, tagName !== "tag:yaml.org,2002:str");
      return schema[identity.SCALAR];
    }
    function findScalarTagByTest({ atKey, directives, schema }, value, token, onError) {
      const tag = schema.tags.find((tag2) => (tag2.default === true || atKey && tag2.default === "key") && tag2.test?.test(value)) || schema[identity.SCALAR];
      if (schema.compat) {
        const compat = schema.compat.find((tag2) => tag2.default && tag2.test?.test(value)) ?? schema[identity.SCALAR];
        if (tag.tag !== compat.tag) {
          const ts = directives.tagString(tag.tag);
          const cs = directives.tagString(compat.tag);
          const msg = `Value may be parsed as either ${ts} or ${cs}`;
          onError(token, "TAG_RESOLVE_FAILED", msg, true);
        }
      }
      return tag;
    }
    exports.composeScalar = composeScalar;
  }
});

// node_modules/yaml/dist/compose/util-empty-scalar-position.js
var require_util_empty_scalar_position = __commonJS({
  "node_modules/yaml/dist/compose/util-empty-scalar-position.js"(exports) {
    "use strict";
    function emptyScalarPosition(offset, before, pos) {
      if (before) {
        pos ?? (pos = before.length);
        for (let i = pos - 1; i >= 0; --i) {
          let st = before[i];
          switch (st.type) {
            case "space":
            case "comment":
            case "newline":
              offset -= st.source.length;
              continue;
          }
          st = before[++i];
          while (st?.type === "space") {
            offset += st.source.length;
            st = before[++i];
          }
          break;
        }
      }
      return offset;
    }
    exports.emptyScalarPosition = emptyScalarPosition;
  }
});

// node_modules/yaml/dist/compose/compose-node.js
var require_compose_node = __commonJS({
  "node_modules/yaml/dist/compose/compose-node.js"(exports) {
    "use strict";
    var Alias = require_Alias();
    var identity = require_identity();
    var composeCollection = require_compose_collection();
    var composeScalar = require_compose_scalar();
    var resolveEnd = require_resolve_end();
    var utilEmptyScalarPosition = require_util_empty_scalar_position();
    var CN = { composeNode, composeEmptyNode };
    function composeNode(ctx, token, props, onError) {
      const atKey = ctx.atKey;
      const { spaceBefore, comment, anchor, tag } = props;
      let node;
      let isSrcToken = true;
      switch (token.type) {
        case "alias":
          node = composeAlias(ctx, token, onError);
          if (anchor || tag)
            onError(token, "ALIAS_PROPS", "An alias node must not specify any properties");
          break;
        case "scalar":
        case "single-quoted-scalar":
        case "double-quoted-scalar":
        case "block-scalar":
          node = composeScalar.composeScalar(ctx, token, tag, onError);
          if (anchor)
            node.anchor = anchor.source.substring(1);
          break;
        case "block-map":
        case "block-seq":
        case "flow-collection":
          try {
            node = composeCollection.composeCollection(CN, ctx, token, props, onError);
            if (anchor)
              node.anchor = anchor.source.substring(1);
          } catch (error) {
            const message = error instanceof Error ? error.message : String(error);
            onError(token, "RESOURCE_EXHAUSTION", message);
          }
          break;
        default: {
          const message = token.type === "error" ? token.message : `Unsupported token (type: ${token.type})`;
          onError(token, "UNEXPECTED_TOKEN", message);
          isSrcToken = false;
        }
      }
      node ?? (node = composeEmptyNode(ctx, token.offset, void 0, null, props, onError));
      if (anchor && node.anchor === "")
        onError(anchor, "BAD_ALIAS", "Anchor cannot be an empty string");
      if (atKey && ctx.options.stringKeys && (!identity.isScalar(node) || typeof node.value !== "string" || node.tag && node.tag !== "tag:yaml.org,2002:str")) {
        const msg = "With stringKeys, all keys must be strings";
        onError(tag ?? token, "NON_STRING_KEY", msg);
      }
      if (spaceBefore)
        node.spaceBefore = true;
      if (comment) {
        if (token.type === "scalar" && token.source === "")
          node.comment = comment;
        else
          node.commentBefore = comment;
      }
      if (ctx.options.keepSourceTokens && isSrcToken)
        node.srcToken = token;
      return node;
    }
    function composeEmptyNode(ctx, offset, before, pos, { spaceBefore, comment, anchor, tag, end }, onError) {
      const token = {
        type: "scalar",
        offset: utilEmptyScalarPosition.emptyScalarPosition(offset, before, pos),
        indent: -1,
        source: ""
      };
      const node = composeScalar.composeScalar(ctx, token, tag, onError);
      if (anchor) {
        node.anchor = anchor.source.substring(1);
        if (node.anchor === "")
          onError(anchor, "BAD_ALIAS", "Anchor cannot be an empty string");
      }
      if (spaceBefore)
        node.spaceBefore = true;
      if (comment) {
        node.comment = comment;
        node.range[2] = end;
      }
      return node;
    }
    function composeAlias({ options }, { offset, source, end }, onError) {
      const alias = new Alias.Alias(source.substring(1));
      if (alias.source === "")
        onError(offset, "BAD_ALIAS", "Alias cannot be an empty string");
      if (alias.source.endsWith(":"))
        onError(offset + source.length - 1, "BAD_ALIAS", "Alias ending in : is ambiguous", true);
      const valueEnd = offset + source.length;
      const re = resolveEnd.resolveEnd(end, valueEnd, options.strict, onError);
      alias.range = [offset, valueEnd, re.offset];
      if (re.comment)
        alias.comment = re.comment;
      return alias;
    }
    exports.composeEmptyNode = composeEmptyNode;
    exports.composeNode = composeNode;
  }
});

// node_modules/yaml/dist/compose/compose-doc.js
var require_compose_doc = __commonJS({
  "node_modules/yaml/dist/compose/compose-doc.js"(exports) {
    "use strict";
    var Document = require_Document();
    var composeNode = require_compose_node();
    var resolveEnd = require_resolve_end();
    var resolveProps = require_resolve_props();
    function composeDoc(options, directives, { offset, start, value, end }, onError) {
      const opts = Object.assign({ _directives: directives }, options);
      const doc = new Document.Document(void 0, opts);
      const ctx = {
        atKey: false,
        atRoot: true,
        directives: doc.directives,
        options: doc.options,
        schema: doc.schema
      };
      const props = resolveProps.resolveProps(start, {
        indicator: "doc-start",
        next: value ?? end?.[0],
        offset,
        onError,
        parentIndent: 0,
        startOnNewline: true
      });
      if (props.found) {
        doc.directives.docStart = true;
        if (value && (value.type === "block-map" || value.type === "block-seq") && !props.hasNewline)
          onError(props.end, "MISSING_CHAR", "Block collection cannot start on same line with directives-end marker");
      }
      doc.contents = value ? composeNode.composeNode(ctx, value, props, onError) : composeNode.composeEmptyNode(ctx, props.end, start, null, props, onError);
      const contentEnd = doc.contents.range[2];
      const re = resolveEnd.resolveEnd(end, contentEnd, false, onError);
      if (re.comment)
        doc.comment = re.comment;
      doc.range = [offset, contentEnd, re.offset];
      return doc;
    }
    exports.composeDoc = composeDoc;
  }
});

// node_modules/yaml/dist/compose/composer.js
var require_composer = __commonJS({
  "node_modules/yaml/dist/compose/composer.js"(exports) {
    "use strict";
    var node_process = __require("process");
    var directives = require_directives();
    var Document = require_Document();
    var errors = require_errors();
    var identity = require_identity();
    var composeDoc = require_compose_doc();
    var resolveEnd = require_resolve_end();
    function getErrorPos(src) {
      if (typeof src === "number")
        return [src, src + 1];
      if (Array.isArray(src))
        return src.length === 2 ? src : [src[0], src[1]];
      const { offset, source } = src;
      return [offset, offset + (typeof source === "string" ? source.length : 1)];
    }
    function parsePrelude(prelude) {
      let comment = "";
      let atComment = false;
      let afterEmptyLine = false;
      for (let i = 0; i < prelude.length; ++i) {
        const source = prelude[i];
        switch (source[0]) {
          case "#":
            comment += (comment === "" ? "" : afterEmptyLine ? "\n\n" : "\n") + (source.substring(1) || " ");
            atComment = true;
            afterEmptyLine = false;
            break;
          case "%":
            if (prelude[i + 1]?.[0] !== "#")
              i += 1;
            atComment = false;
            break;
          default:
            if (!atComment)
              afterEmptyLine = true;
            atComment = false;
        }
      }
      return { comment, afterEmptyLine };
    }
    var Composer = class {
      constructor(options = {}) {
        this.doc = null;
        this.atDirectives = false;
        this.prelude = [];
        this.errors = [];
        this.warnings = [];
        this.onError = (source, code, message, warning) => {
          const pos = getErrorPos(source);
          if (warning)
            this.warnings.push(new errors.YAMLWarning(pos, code, message));
          else
            this.errors.push(new errors.YAMLParseError(pos, code, message));
        };
        this.directives = new directives.Directives({ version: options.version || "1.2" });
        this.options = options;
      }
      decorate(doc, afterDoc) {
        const { comment, afterEmptyLine } = parsePrelude(this.prelude);
        if (comment) {
          const dc = doc.contents;
          if (afterDoc) {
            doc.comment = doc.comment ? `${doc.comment}
${comment}` : comment;
          } else if (afterEmptyLine || doc.directives.docStart || !dc) {
            doc.commentBefore = comment;
          } else if (identity.isCollection(dc) && !dc.flow && dc.items.length > 0) {
            let it = dc.items[0];
            if (identity.isPair(it))
              it = it.key;
            const cb = it.commentBefore;
            it.commentBefore = cb ? `${comment}
${cb}` : comment;
          } else {
            const cb = dc.commentBefore;
            dc.commentBefore = cb ? `${comment}
${cb}` : comment;
          }
        }
        if (afterDoc) {
          for (let i = 0; i < this.errors.length; ++i)
            doc.errors.push(this.errors[i]);
          for (let i = 0; i < this.warnings.length; ++i)
            doc.warnings.push(this.warnings[i]);
        } else {
          doc.errors = this.errors;
          doc.warnings = this.warnings;
        }
        this.prelude = [];
        this.errors = [];
        this.warnings = [];
      }
      /**
       * Current stream status information.
       *
       * Mostly useful at the end of input for an empty stream.
       */
      streamInfo() {
        return {
          comment: parsePrelude(this.prelude).comment,
          directives: this.directives,
          errors: this.errors,
          warnings: this.warnings
        };
      }
      /**
       * Compose tokens into documents.
       *
       * @param forceDoc - If the stream contains no document, still emit a final document including any comments and directives that would be applied to a subsequent document.
       * @param endOffset - Should be set if `forceDoc` is also set, to set the document range end and to indicate errors correctly.
       */
      *compose(tokens, forceDoc = false, endOffset = -1) {
        for (const token of tokens)
          yield* this.next(token);
        yield* this.end(forceDoc, endOffset);
      }
      /** Advance the composer by one CST token. */
      *next(token) {
        if (node_process.env.LOG_STREAM)
          console.dir(token, { depth: null });
        switch (token.type) {
          case "directive":
            this.directives.add(token.source, (offset, message, warning) => {
              const pos = getErrorPos(token);
              pos[0] += offset;
              this.onError(pos, "BAD_DIRECTIVE", message, warning);
            });
            this.prelude.push(token.source);
            this.atDirectives = true;
            break;
          case "document": {
            const doc = composeDoc.composeDoc(this.options, this.directives, token, this.onError);
            if (this.atDirectives && !doc.directives.docStart)
              this.onError(token, "MISSING_CHAR", "Missing directives-end/doc-start indicator line");
            this.decorate(doc, false);
            if (this.doc)
              yield this.doc;
            this.doc = doc;
            this.atDirectives = false;
            break;
          }
          case "byte-order-mark":
          case "space":
            break;
          case "comment":
          case "newline":
            this.prelude.push(token.source);
            break;
          case "error": {
            const msg = token.source ? `${token.message}: ${JSON.stringify(token.source)}` : token.message;
            const error = new errors.YAMLParseError(getErrorPos(token), "UNEXPECTED_TOKEN", msg);
            if (this.atDirectives || !this.doc)
              this.errors.push(error);
            else
              this.doc.errors.push(error);
            break;
          }
          case "doc-end": {
            if (!this.doc) {
              const msg = "Unexpected doc-end without preceding document";
              this.errors.push(new errors.YAMLParseError(getErrorPos(token), "UNEXPECTED_TOKEN", msg));
              break;
            }
            this.doc.directives.docEnd = true;
            const end = resolveEnd.resolveEnd(token.end, token.offset + token.source.length, this.doc.options.strict, this.onError);
            this.decorate(this.doc, true);
            if (end.comment) {
              const dc = this.doc.comment;
              this.doc.comment = dc ? `${dc}
${end.comment}` : end.comment;
            }
            this.doc.range[2] = end.offset;
            break;
          }
          default:
            this.errors.push(new errors.YAMLParseError(getErrorPos(token), "UNEXPECTED_TOKEN", `Unsupported token ${token.type}`));
        }
      }
      /**
       * Call at end of input to yield any remaining document.
       *
       * @param forceDoc - If the stream contains no document, still emit a final document including any comments and directives that would be applied to a subsequent document.
       * @param endOffset - Should be set if `forceDoc` is also set, to set the document range end and to indicate errors correctly.
       */
      *end(forceDoc = false, endOffset = -1) {
        if (this.doc) {
          this.decorate(this.doc, true);
          yield this.doc;
          this.doc = null;
        } else if (forceDoc) {
          const opts = Object.assign({ _directives: this.directives }, this.options);
          const doc = new Document.Document(void 0, opts);
          if (this.atDirectives)
            this.onError(endOffset, "MISSING_CHAR", "Missing directives-end indicator line");
          doc.range = [0, endOffset, endOffset];
          this.decorate(doc, false);
          yield doc;
        }
      }
    };
    exports.Composer = Composer;
  }
});

// node_modules/yaml/dist/parse/cst-scalar.js
var require_cst_scalar = __commonJS({
  "node_modules/yaml/dist/parse/cst-scalar.js"(exports) {
    "use strict";
    var resolveBlockScalar = require_resolve_block_scalar();
    var resolveFlowScalar = require_resolve_flow_scalar();
    var errors = require_errors();
    var stringifyString = require_stringifyString();
    function resolveAsScalar(token, strict = true, onError) {
      if (token) {
        const _onError = (pos, code, message) => {
          const offset = typeof pos === "number" ? pos : Array.isArray(pos) ? pos[0] : pos.offset;
          if (onError)
            onError(offset, code, message);
          else
            throw new errors.YAMLParseError([offset, offset + 1], code, message);
        };
        switch (token.type) {
          case "scalar":
          case "single-quoted-scalar":
          case "double-quoted-scalar":
            return resolveFlowScalar.resolveFlowScalar(token, strict, _onError);
          case "block-scalar":
            return resolveBlockScalar.resolveBlockScalar({ options: { strict } }, token, _onError);
        }
      }
      return null;
    }
    function createScalarToken(value, context) {
      const { implicitKey = false, indent, inFlow = false, offset = -1, type = "PLAIN" } = context;
      const source = stringifyString.stringifyString({ type, value }, {
        implicitKey,
        indent: indent > 0 ? " ".repeat(indent) : "",
        inFlow,
        options: { blockQuote: true, lineWidth: -1 }
      });
      const end = context.end ?? [
        { type: "newline", offset: -1, indent, source: "\n" }
      ];
      switch (source[0]) {
        case "|":
        case ">": {
          const he = source.indexOf("\n");
          const head = source.substring(0, he);
          const body = source.substring(he + 1) + "\n";
          const props = [
            { type: "block-scalar-header", offset, indent, source: head }
          ];
          if (!addEndtoBlockProps(props, end))
            props.push({ type: "newline", offset: -1, indent, source: "\n" });
          return { type: "block-scalar", offset, indent, props, source: body };
        }
        case '"':
          return { type: "double-quoted-scalar", offset, indent, source, end };
        case "'":
          return { type: "single-quoted-scalar", offset, indent, source, end };
        default:
          return { type: "scalar", offset, indent, source, end };
      }
    }
    function setScalarValue(token, value, context = {}) {
      let { afterKey = false, implicitKey = false, inFlow = false, type } = context;
      let indent = "indent" in token ? token.indent : null;
      if (afterKey && typeof indent === "number")
        indent += 2;
      if (!type)
        switch (token.type) {
          case "single-quoted-scalar":
            type = "QUOTE_SINGLE";
            break;
          case "double-quoted-scalar":
            type = "QUOTE_DOUBLE";
            break;
          case "block-scalar": {
            const header = token.props[0];
            if (header.type !== "block-scalar-header")
              throw new Error("Invalid block scalar header");
            type = header.source[0] === ">" ? "BLOCK_FOLDED" : "BLOCK_LITERAL";
            break;
          }
          default:
            type = "PLAIN";
        }
      const source = stringifyString.stringifyString({ type, value }, {
        implicitKey: implicitKey || indent === null,
        indent: indent !== null && indent > 0 ? " ".repeat(indent) : "",
        inFlow,
        options: { blockQuote: true, lineWidth: -1 }
      });
      switch (source[0]) {
        case "|":
        case ">":
          setBlockScalarValue(token, source);
          break;
        case '"':
          setFlowScalarValue(token, source, "double-quoted-scalar");
          break;
        case "'":
          setFlowScalarValue(token, source, "single-quoted-scalar");
          break;
        default:
          setFlowScalarValue(token, source, "scalar");
      }
    }
    function setBlockScalarValue(token, source) {
      const he = source.indexOf("\n");
      const head = source.substring(0, he);
      const body = source.substring(he + 1) + "\n";
      if (token.type === "block-scalar") {
        const header = token.props[0];
        if (header.type !== "block-scalar-header")
          throw new Error("Invalid block scalar header");
        header.source = head;
        token.source = body;
      } else {
        const { offset } = token;
        const indent = "indent" in token ? token.indent : -1;
        const props = [
          { type: "block-scalar-header", offset, indent, source: head }
        ];
        if (!addEndtoBlockProps(props, "end" in token ? token.end : void 0))
          props.push({ type: "newline", offset: -1, indent, source: "\n" });
        for (const key of Object.keys(token))
          if (key !== "type" && key !== "offset")
            delete token[key];
        Object.assign(token, { type: "block-scalar", indent, props, source: body });
      }
    }
    function addEndtoBlockProps(props, end) {
      if (end)
        for (const st of end)
          switch (st.type) {
            case "space":
            case "comment":
              props.push(st);
              break;
            case "newline":
              props.push(st);
              return true;
          }
      return false;
    }
    function setFlowScalarValue(token, source, type) {
      switch (token.type) {
        case "scalar":
        case "double-quoted-scalar":
        case "single-quoted-scalar":
          token.type = type;
          token.source = source;
          break;
        case "block-scalar": {
          const end = token.props.slice(1);
          let oa = source.length;
          if (token.props[0].type === "block-scalar-header")
            oa -= token.props[0].source.length;
          for (const tok of end)
            tok.offset += oa;
          delete token.props;
          Object.assign(token, { type, source, end });
          break;
        }
        case "block-map":
        case "block-seq": {
          const offset = token.offset + source.length;
          const nl = { type: "newline", offset, indent: token.indent, source: "\n" };
          delete token.items;
          Object.assign(token, { type, source, end: [nl] });
          break;
        }
        default: {
          const indent = "indent" in token ? token.indent : -1;
          const end = "end" in token && Array.isArray(token.end) ? token.end.filter((st) => st.type === "space" || st.type === "comment" || st.type === "newline") : [];
          for (const key of Object.keys(token))
            if (key !== "type" && key !== "offset")
              delete token[key];
          Object.assign(token, { type, indent, source, end });
        }
      }
    }
    exports.createScalarToken = createScalarToken;
    exports.resolveAsScalar = resolveAsScalar;
    exports.setScalarValue = setScalarValue;
  }
});

// node_modules/yaml/dist/parse/cst-stringify.js
var require_cst_stringify = __commonJS({
  "node_modules/yaml/dist/parse/cst-stringify.js"(exports) {
    "use strict";
    var stringify = (cst) => "type" in cst ? stringifyToken(cst) : stringifyItem(cst);
    function stringifyToken(token) {
      switch (token.type) {
        case "block-scalar": {
          let res = "";
          for (const tok of token.props)
            res += stringifyToken(tok);
          return res + token.source;
        }
        case "block-map":
        case "block-seq": {
          let res = "";
          for (const item of token.items)
            res += stringifyItem(item);
          return res;
        }
        case "flow-collection": {
          let res = token.start.source;
          for (const item of token.items)
            res += stringifyItem(item);
          for (const st of token.end)
            res += st.source;
          return res;
        }
        case "document": {
          let res = stringifyItem(token);
          if (token.end)
            for (const st of token.end)
              res += st.source;
          return res;
        }
        default: {
          let res = token.source;
          if ("end" in token && token.end)
            for (const st of token.end)
              res += st.source;
          return res;
        }
      }
    }
    function stringifyItem({ start, key, sep, value }) {
      let res = "";
      for (const st of start)
        res += st.source;
      if (key)
        res += stringifyToken(key);
      if (sep)
        for (const st of sep)
          res += st.source;
      if (value)
        res += stringifyToken(value);
      return res;
    }
    exports.stringify = stringify;
  }
});

// node_modules/yaml/dist/parse/cst-visit.js
var require_cst_visit = __commonJS({
  "node_modules/yaml/dist/parse/cst-visit.js"(exports) {
    "use strict";
    var BREAK = /* @__PURE__ */ Symbol("break visit");
    var SKIP = /* @__PURE__ */ Symbol("skip children");
    var REMOVE = /* @__PURE__ */ Symbol("remove item");
    function visit(cst, visitor) {
      if ("type" in cst && cst.type === "document")
        cst = { start: cst.start, value: cst.value };
      _visit(Object.freeze([]), cst, visitor);
    }
    visit.BREAK = BREAK;
    visit.SKIP = SKIP;
    visit.REMOVE = REMOVE;
    visit.itemAtPath = (cst, path) => {
      let item = cst;
      for (const [field, index] of path) {
        const tok = item?.[field];
        if (tok && "items" in tok) {
          item = tok.items[index];
        } else
          return void 0;
      }
      return item;
    };
    visit.parentCollection = (cst, path) => {
      const parent = visit.itemAtPath(cst, path.slice(0, -1));
      const field = path[path.length - 1][0];
      const coll = parent?.[field];
      if (coll && "items" in coll)
        return coll;
      throw new Error("Parent collection not found");
    };
    function _visit(path, item, visitor) {
      let ctrl = visitor(item, path);
      if (typeof ctrl === "symbol")
        return ctrl;
      for (const field of ["key", "value"]) {
        const token = item[field];
        if (token && "items" in token) {
          for (let i = 0; i < token.items.length; ++i) {
            const ci = _visit(Object.freeze(path.concat([[field, i]])), token.items[i], visitor);
            if (typeof ci === "number")
              i = ci - 1;
            else if (ci === BREAK)
              return BREAK;
            else if (ci === REMOVE) {
              token.items.splice(i, 1);
              i -= 1;
            }
          }
          if (typeof ctrl === "function" && field === "key")
            ctrl = ctrl(item, path);
        }
      }
      return typeof ctrl === "function" ? ctrl(item, path) : ctrl;
    }
    exports.visit = visit;
  }
});

// node_modules/yaml/dist/parse/cst.js
var require_cst = __commonJS({
  "node_modules/yaml/dist/parse/cst.js"(exports) {
    "use strict";
    var cstScalar = require_cst_scalar();
    var cstStringify = require_cst_stringify();
    var cstVisit = require_cst_visit();
    var BOM = "\uFEFF";
    var DOCUMENT = "";
    var FLOW_END = "";
    var SCALAR = "";
    var isCollection = (token) => !!token && "items" in token;
    var isScalar3 = (token) => !!token && (token.type === "scalar" || token.type === "single-quoted-scalar" || token.type === "double-quoted-scalar" || token.type === "block-scalar");
    function prettyToken(token) {
      switch (token) {
        case BOM:
          return "<BOM>";
        case DOCUMENT:
          return "<DOC>";
        case FLOW_END:
          return "<FLOW_END>";
        case SCALAR:
          return "<SCALAR>";
        default:
          return JSON.stringify(token);
      }
    }
    function tokenType(source) {
      switch (source) {
        case BOM:
          return "byte-order-mark";
        case DOCUMENT:
          return "doc-mode";
        case FLOW_END:
          return "flow-error-end";
        case SCALAR:
          return "scalar";
        case "---":
          return "doc-start";
        case "...":
          return "doc-end";
        case "":
        case "\n":
        case "\r\n":
          return "newline";
        case "-":
          return "seq-item-ind";
        case "?":
          return "explicit-key-ind";
        case ":":
          return "map-value-ind";
        case "{":
          return "flow-map-start";
        case "}":
          return "flow-map-end";
        case "[":
          return "flow-seq-start";
        case "]":
          return "flow-seq-end";
        case ",":
          return "comma";
      }
      switch (source[0]) {
        case " ":
        case "	":
          return "space";
        case "#":
          return "comment";
        case "%":
          return "directive-line";
        case "*":
          return "alias";
        case "&":
          return "anchor";
        case "!":
          return "tag";
        case "'":
          return "single-quoted-scalar";
        case '"':
          return "double-quoted-scalar";
        case "|":
        case ">":
          return "block-scalar-header";
      }
      return null;
    }
    exports.createScalarToken = cstScalar.createScalarToken;
    exports.resolveAsScalar = cstScalar.resolveAsScalar;
    exports.setScalarValue = cstScalar.setScalarValue;
    exports.stringify = cstStringify.stringify;
    exports.visit = cstVisit.visit;
    exports.BOM = BOM;
    exports.DOCUMENT = DOCUMENT;
    exports.FLOW_END = FLOW_END;
    exports.SCALAR = SCALAR;
    exports.isCollection = isCollection;
    exports.isScalar = isScalar3;
    exports.prettyToken = prettyToken;
    exports.tokenType = tokenType;
  }
});

// node_modules/yaml/dist/parse/lexer.js
var require_lexer = __commonJS({
  "node_modules/yaml/dist/parse/lexer.js"(exports) {
    "use strict";
    var cst = require_cst();
    function isEmpty(ch) {
      switch (ch) {
        case void 0:
        case " ":
        case "\n":
        case "\r":
        case "	":
          return true;
        default:
          return false;
      }
    }
    var hexDigits = new Set("0123456789ABCDEFabcdef");
    var tagChars = new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()");
    var flowIndicatorChars = new Set(",[]{}");
    var invalidAnchorChars = new Set(" ,[]{}\n\r	");
    var isNotAnchorChar = (ch) => !ch || invalidAnchorChars.has(ch);
    var Lexer = class {
      constructor() {
        this.atEnd = false;
        this.blockScalarIndent = -1;
        this.blockScalarKeep = false;
        this.buffer = "";
        this.flowKey = false;
        this.flowLevel = 0;
        this.indentNext = 0;
        this.indentValue = 0;
        this.lineEndPos = null;
        this.next = null;
        this.pos = 0;
      }
      /**
       * Generate YAML tokens from the `source` string. If `incomplete`,
       * a part of the last line may be left as a buffer for the next call.
       *
       * @returns A generator of lexical tokens
       */
      *lex(source, incomplete = false) {
        if (source) {
          if (typeof source !== "string")
            throw TypeError("source is not a string");
          this.buffer = this.buffer ? this.buffer + source : source;
          this.lineEndPos = null;
        }
        this.atEnd = !incomplete;
        let next = this.next ?? "stream";
        while (next && (incomplete || this.hasChars(1)))
          next = yield* this.parseNext(next);
      }
      atLineEnd() {
        let i = this.pos;
        let ch = this.buffer[i];
        while (ch === " " || ch === "	")
          ch = this.buffer[++i];
        if (!ch || ch === "#" || ch === "\n")
          return true;
        if (ch === "\r")
          return this.buffer[i + 1] === "\n";
        return false;
      }
      charAt(n) {
        return this.buffer[this.pos + n];
      }
      continueScalar(offset) {
        let ch = this.buffer[offset];
        if (this.indentNext > 0) {
          let indent = 0;
          while (ch === " ")
            ch = this.buffer[++indent + offset];
          if (ch === "\r") {
            const next = this.buffer[indent + offset + 1];
            if (next === "\n" || !next && !this.atEnd)
              return offset + indent + 1;
          }
          return ch === "\n" || indent >= this.indentNext || !ch && !this.atEnd ? offset + indent : -1;
        }
        if (ch === "-" || ch === ".") {
          const dt = this.buffer.substr(offset, 3);
          if ((dt === "---" || dt === "...") && isEmpty(this.buffer[offset + 3]))
            return -1;
        }
        return offset;
      }
      getLine() {
        let end = this.lineEndPos;
        if (typeof end !== "number" || end !== -1 && end < this.pos) {
          end = this.buffer.indexOf("\n", this.pos);
          this.lineEndPos = end;
        }
        if (end === -1)
          return this.atEnd ? this.buffer.substring(this.pos) : null;
        if (this.buffer[end - 1] === "\r")
          end -= 1;
        return this.buffer.substring(this.pos, end);
      }
      hasChars(n) {
        return this.pos + n <= this.buffer.length;
      }
      setNext(state) {
        this.buffer = this.buffer.substring(this.pos);
        this.pos = 0;
        this.lineEndPos = null;
        this.next = state;
        return null;
      }
      peek(n) {
        return this.buffer.substr(this.pos, n);
      }
      *parseNext(next) {
        switch (next) {
          case "stream":
            return yield* this.parseStream();
          case "line-start":
            return yield* this.parseLineStart();
          case "block-start":
            return yield* this.parseBlockStart();
          case "doc":
            return yield* this.parseDocument();
          case "flow":
            return yield* this.parseFlowCollection();
          case "quoted-scalar":
            return yield* this.parseQuotedScalar();
          case "block-scalar":
            return yield* this.parseBlockScalar();
          case "plain-scalar":
            return yield* this.parsePlainScalar();
        }
      }
      *parseStream() {
        let line = this.getLine();
        if (line === null)
          return this.setNext("stream");
        if (line[0] === cst.BOM) {
          yield* this.pushCount(1);
          line = line.substring(1);
        }
        if (line[0] === "%") {
          let dirEnd = line.length;
          let cs = line.indexOf("#");
          while (cs !== -1) {
            const ch = line[cs - 1];
            if (ch === " " || ch === "	") {
              dirEnd = cs - 1;
              break;
            } else {
              cs = line.indexOf("#", cs + 1);
            }
          }
          while (true) {
            const ch = line[dirEnd - 1];
            if (ch === " " || ch === "	")
              dirEnd -= 1;
            else
              break;
          }
          const n = (yield* this.pushCount(dirEnd)) + (yield* this.pushSpaces(true));
          yield* this.pushCount(line.length - n);
          this.pushNewline();
          return "stream";
        }
        if (this.atLineEnd()) {
          const sp = yield* this.pushSpaces(true);
          yield* this.pushCount(line.length - sp);
          yield* this.pushNewline();
          return "stream";
        }
        yield cst.DOCUMENT;
        return yield* this.parseLineStart();
      }
      *parseLineStart() {
        const ch = this.charAt(0);
        if (!ch && !this.atEnd)
          return this.setNext("line-start");
        if (ch === "-" || ch === ".") {
          if (!this.atEnd && !this.hasChars(4))
            return this.setNext("line-start");
          const s = this.peek(3);
          if ((s === "---" || s === "...") && isEmpty(this.charAt(3))) {
            yield* this.pushCount(3);
            this.indentValue = 0;
            this.indentNext = 0;
            return s === "---" ? "doc" : "stream";
          }
        }
        this.indentValue = yield* this.pushSpaces(false);
        if (this.indentNext > this.indentValue && !isEmpty(this.charAt(1)))
          this.indentNext = this.indentValue;
        return yield* this.parseBlockStart();
      }
      *parseBlockStart() {
        const [ch0, ch1] = this.peek(2);
        if (!ch1 && !this.atEnd)
          return this.setNext("block-start");
        if ((ch0 === "-" || ch0 === "?" || ch0 === ":") && isEmpty(ch1)) {
          const n = (yield* this.pushCount(1)) + (yield* this.pushSpaces(true));
          this.indentNext = this.indentValue + 1;
          this.indentValue += n;
          return "block-start";
        }
        return "doc";
      }
      *parseDocument() {
        yield* this.pushSpaces(true);
        const line = this.getLine();
        if (line === null)
          return this.setNext("doc");
        let n = yield* this.pushIndicators();
        switch (line[n]) {
          case "#":
            yield* this.pushCount(line.length - n);
          // fallthrough
          case void 0:
            yield* this.pushNewline();
            return yield* this.parseLineStart();
          case "{":
          case "[":
            yield* this.pushCount(1);
            this.flowKey = false;
            this.flowLevel = 1;
            return "flow";
          case "}":
          case "]":
            yield* this.pushCount(1);
            return "doc";
          case "*":
            yield* this.pushUntil(isNotAnchorChar);
            return "doc";
          case '"':
          case "'":
            return yield* this.parseQuotedScalar();
          case "|":
          case ">":
            n += yield* this.parseBlockScalarHeader();
            n += yield* this.pushSpaces(true);
            yield* this.pushCount(line.length - n);
            yield* this.pushNewline();
            return yield* this.parseBlockScalar();
          default:
            return yield* this.parsePlainScalar();
        }
      }
      *parseFlowCollection() {
        let nl, sp;
        let indent = -1;
        do {
          nl = yield* this.pushNewline();
          if (nl > 0) {
            sp = yield* this.pushSpaces(false);
            this.indentValue = indent = sp;
          } else {
            sp = 0;
          }
          sp += yield* this.pushSpaces(true);
        } while (nl + sp > 0);
        const line = this.getLine();
        if (line === null)
          return this.setNext("flow");
        if (indent !== -1 && indent < this.indentNext && line[0] !== "#" || indent === 0 && (line.startsWith("---") || line.startsWith("...")) && isEmpty(line[3])) {
          const atFlowEndMarker = indent === this.indentNext - 1 && this.flowLevel === 1 && (line[0] === "]" || line[0] === "}");
          if (!atFlowEndMarker) {
            this.flowLevel = 0;
            yield cst.FLOW_END;
            return yield* this.parseLineStart();
          }
        }
        let n = 0;
        while (line[n] === ",") {
          n += yield* this.pushCount(1);
          n += yield* this.pushSpaces(true);
          this.flowKey = false;
        }
        n += yield* this.pushIndicators();
        switch (line[n]) {
          case void 0:
            return "flow";
          case "#":
            yield* this.pushCount(line.length - n);
            return "flow";
          case "{":
          case "[":
            yield* this.pushCount(1);
            this.flowKey = false;
            this.flowLevel += 1;
            return "flow";
          case "}":
          case "]":
            yield* this.pushCount(1);
            this.flowKey = true;
            this.flowLevel -= 1;
            return this.flowLevel ? "flow" : "doc";
          case "*":
            yield* this.pushUntil(isNotAnchorChar);
            return "flow";
          case '"':
          case "'":
            this.flowKey = true;
            return yield* this.parseQuotedScalar();
          case ":": {
            const next = this.charAt(1);
            if (this.flowKey || isEmpty(next) || next === ",") {
              this.flowKey = false;
              yield* this.pushCount(1);
              yield* this.pushSpaces(true);
              return "flow";
            }
          }
          // fallthrough
          default:
            this.flowKey = false;
            return yield* this.parsePlainScalar();
        }
      }
      *parseQuotedScalar() {
        const quote = this.charAt(0);
        let end = this.buffer.indexOf(quote, this.pos + 1);
        if (quote === "'") {
          while (end !== -1 && this.buffer[end + 1] === "'")
            end = this.buffer.indexOf("'", end + 2);
        } else {
          while (end !== -1) {
            let n = 0;
            while (this.buffer[end - 1 - n] === "\\")
              n += 1;
            if (n % 2 === 0)
              break;
            end = this.buffer.indexOf('"', end + 1);
          }
        }
        const qb = this.buffer.substring(0, end);
        let nl = qb.indexOf("\n", this.pos);
        if (nl !== -1) {
          while (nl !== -1) {
            const cs = this.continueScalar(nl + 1);
            if (cs === -1)
              break;
            nl = qb.indexOf("\n", cs);
          }
          if (nl !== -1) {
            end = nl - (qb[nl - 1] === "\r" ? 2 : 1);
          }
        }
        if (end === -1) {
          if (!this.atEnd)
            return this.setNext("quoted-scalar");
          end = this.buffer.length;
        }
        yield* this.pushToIndex(end + 1, false);
        return this.flowLevel ? "flow" : "doc";
      }
      *parseBlockScalarHeader() {
        this.blockScalarIndent = -1;
        this.blockScalarKeep = false;
        let i = this.pos;
        while (true) {
          const ch = this.buffer[++i];
          if (ch === "+")
            this.blockScalarKeep = true;
          else if (ch > "0" && ch <= "9")
            this.blockScalarIndent = Number(ch) - 1;
          else if (ch !== "-")
            break;
        }
        return yield* this.pushUntil((ch) => isEmpty(ch) || ch === "#");
      }
      *parseBlockScalar() {
        let nl = this.pos - 1;
        let indent = 0;
        let ch;
        loop: for (let i2 = this.pos; ch = this.buffer[i2]; ++i2) {
          switch (ch) {
            case " ":
              indent += 1;
              break;
            case "\n":
              nl = i2;
              indent = 0;
              break;
            case "\r": {
              const next = this.buffer[i2 + 1];
              if (!next && !this.atEnd)
                return this.setNext("block-scalar");
              if (next === "\n")
                break;
            }
            // fallthrough
            default:
              break loop;
          }
        }
        if (!ch && !this.atEnd)
          return this.setNext("block-scalar");
        if (indent >= this.indentNext) {
          if (this.blockScalarIndent === -1)
            this.indentNext = indent;
          else {
            this.indentNext = this.blockScalarIndent + (this.indentNext === 0 ? 1 : this.indentNext);
          }
          do {
            const cs = this.continueScalar(nl + 1);
            if (cs === -1)
              break;
            nl = this.buffer.indexOf("\n", cs);
          } while (nl !== -1);
          if (nl === -1) {
            if (!this.atEnd)
              return this.setNext("block-scalar");
            nl = this.buffer.length;
          }
        }
        let i = nl + 1;
        ch = this.buffer[i];
        while (ch === " ")
          ch = this.buffer[++i];
        if (ch === "	") {
          while (ch === "	" || ch === " " || ch === "\r" || ch === "\n")
            ch = this.buffer[++i];
          nl = i - 1;
        } else if (!this.blockScalarKeep) {
          do {
            let i2 = nl - 1;
            let ch2 = this.buffer[i2];
            if (ch2 === "\r")
              ch2 = this.buffer[--i2];
            const lastChar = i2;
            while (ch2 === " ")
              ch2 = this.buffer[--i2];
            if (ch2 === "\n" && i2 >= this.pos && i2 + 1 + indent > lastChar)
              nl = i2;
            else
              break;
          } while (true);
        }
        yield cst.SCALAR;
        yield* this.pushToIndex(nl + 1, true);
        return yield* this.parseLineStart();
      }
      *parsePlainScalar() {
        const inFlow = this.flowLevel > 0;
        let end = this.pos - 1;
        let i = this.pos - 1;
        let ch;
        while (ch = this.buffer[++i]) {
          if (ch === ":") {
            const next = this.buffer[i + 1];
            if (isEmpty(next) || inFlow && flowIndicatorChars.has(next))
              break;
            end = i;
          } else if (isEmpty(ch)) {
            let next = this.buffer[i + 1];
            if (ch === "\r") {
              if (next === "\n") {
                i += 1;
                ch = "\n";
                next = this.buffer[i + 1];
              } else
                end = i;
            }
            if (next === "#" || inFlow && flowIndicatorChars.has(next))
              break;
            if (ch === "\n") {
              const cs = this.continueScalar(i + 1);
              if (cs === -1)
                break;
              i = Math.max(i, cs - 2);
            }
          } else {
            if (inFlow && flowIndicatorChars.has(ch))
              break;
            end = i;
          }
        }
        if (!ch && !this.atEnd)
          return this.setNext("plain-scalar");
        yield cst.SCALAR;
        yield* this.pushToIndex(end + 1, true);
        return inFlow ? "flow" : "doc";
      }
      *pushCount(n) {
        if (n > 0) {
          yield this.buffer.substr(this.pos, n);
          this.pos += n;
          return n;
        }
        return 0;
      }
      *pushToIndex(i, allowEmpty) {
        const s = this.buffer.slice(this.pos, i);
        if (s) {
          yield s;
          this.pos += s.length;
          return s.length;
        } else if (allowEmpty)
          yield "";
        return 0;
      }
      *pushIndicators() {
        let n = 0;
        loop: while (true) {
          switch (this.charAt(0)) {
            case "!":
              n += yield* this.pushTag();
              n += yield* this.pushSpaces(true);
              continue loop;
            case "&":
              n += yield* this.pushUntil(isNotAnchorChar);
              n += yield* this.pushSpaces(true);
              continue loop;
            case "-":
            // this is an error
            case "?":
            // this is an error outside flow collections
            case ":": {
              const inFlow = this.flowLevel > 0;
              const ch1 = this.charAt(1);
              if (isEmpty(ch1) || inFlow && flowIndicatorChars.has(ch1)) {
                if (!inFlow)
                  this.indentNext = this.indentValue + 1;
                else if (this.flowKey)
                  this.flowKey = false;
                n += yield* this.pushCount(1);
                n += yield* this.pushSpaces(true);
                continue loop;
              }
            }
          }
          break loop;
        }
        return n;
      }
      *pushTag() {
        if (this.charAt(1) === "<") {
          let i = this.pos + 2;
          let ch = this.buffer[i];
          while (!isEmpty(ch) && ch !== ">")
            ch = this.buffer[++i];
          return yield* this.pushToIndex(ch === ">" ? i + 1 : i, false);
        } else {
          let i = this.pos + 1;
          let ch = this.buffer[i];
          while (ch) {
            if (tagChars.has(ch))
              ch = this.buffer[++i];
            else if (ch === "%" && hexDigits.has(this.buffer[i + 1]) && hexDigits.has(this.buffer[i + 2])) {
              ch = this.buffer[i += 3];
            } else
              break;
          }
          return yield* this.pushToIndex(i, false);
        }
      }
      *pushNewline() {
        const ch = this.buffer[this.pos];
        if (ch === "\n")
          return yield* this.pushCount(1);
        else if (ch === "\r" && this.charAt(1) === "\n")
          return yield* this.pushCount(2);
        else
          return 0;
      }
      *pushSpaces(allowTabs) {
        let i = this.pos - 1;
        let ch;
        do {
          ch = this.buffer[++i];
        } while (ch === " " || allowTabs && ch === "	");
        const n = i - this.pos;
        if (n > 0) {
          yield this.buffer.substr(this.pos, n);
          this.pos = i;
        }
        return n;
      }
      *pushUntil(test) {
        let i = this.pos;
        let ch = this.buffer[i];
        while (!test(ch))
          ch = this.buffer[++i];
        return yield* this.pushToIndex(i, false);
      }
    };
    exports.Lexer = Lexer;
  }
});

// node_modules/yaml/dist/parse/line-counter.js
var require_line_counter = __commonJS({
  "node_modules/yaml/dist/parse/line-counter.js"(exports) {
    "use strict";
    var LineCounter2 = class {
      constructor() {
        this.lineStarts = [];
        this.addNewLine = (offset) => this.lineStarts.push(offset);
        this.linePos = (offset) => {
          let low = 0;
          let high = this.lineStarts.length;
          while (low < high) {
            const mid = low + high >> 1;
            if (this.lineStarts[mid] < offset)
              low = mid + 1;
            else
              high = mid;
          }
          if (this.lineStarts[low] === offset)
            return { line: low + 1, col: 1 };
          if (low === 0)
            return { line: 0, col: offset };
          const start = this.lineStarts[low - 1];
          return { line: low, col: offset - start + 1 };
        };
      }
    };
    exports.LineCounter = LineCounter2;
  }
});

// node_modules/yaml/dist/parse/parser.js
var require_parser = __commonJS({
  "node_modules/yaml/dist/parse/parser.js"(exports) {
    "use strict";
    var node_process = __require("process");
    var cst = require_cst();
    var lexer = require_lexer();
    function includesToken(list, type) {
      for (let i = 0; i < list.length; ++i)
        if (list[i].type === type)
          return true;
      return false;
    }
    function findNonEmptyIndex(list) {
      for (let i = 0; i < list.length; ++i) {
        switch (list[i].type) {
          case "space":
          case "comment":
          case "newline":
            break;
          default:
            return i;
        }
      }
      return -1;
    }
    function isFlowToken(token) {
      switch (token?.type) {
        case "alias":
        case "scalar":
        case "single-quoted-scalar":
        case "double-quoted-scalar":
        case "flow-collection":
          return true;
        default:
          return false;
      }
    }
    function getPrevProps(parent) {
      switch (parent.type) {
        case "document":
          return parent.start;
        case "block-map": {
          const it = parent.items[parent.items.length - 1];
          return it.sep ?? it.start;
        }
        case "block-seq":
          return parent.items[parent.items.length - 1].start;
        /* istanbul ignore next should not happen */
        default:
          return [];
      }
    }
    function getFirstKeyStartProps(prev) {
      if (prev.length === 0)
        return [];
      let i = prev.length;
      loop: while (--i >= 0) {
        switch (prev[i].type) {
          case "doc-start":
          case "explicit-key-ind":
          case "map-value-ind":
          case "seq-item-ind":
          case "newline":
            break loop;
        }
      }
      while (prev[++i]?.type === "space") {
      }
      return prev.splice(i, prev.length);
    }
    function arrayPushArray(target, source) {
      if (source.length < 1e5)
        Array.prototype.push.apply(target, source);
      else
        for (let i = 0; i < source.length; ++i)
          target.push(source[i]);
    }
    function fixFlowSeqItems(fc) {
      if (fc.start.type === "flow-seq-start") {
        for (const it of fc.items) {
          if (it.sep && !it.value && !includesToken(it.start, "explicit-key-ind") && !includesToken(it.sep, "map-value-ind")) {
            if (it.key)
              it.value = it.key;
            delete it.key;
            if (isFlowToken(it.value)) {
              if (it.value.end)
                arrayPushArray(it.value.end, it.sep);
              else
                it.value.end = it.sep;
            } else
              arrayPushArray(it.start, it.sep);
            delete it.sep;
          }
        }
      }
    }
    var Parser2 = class {
      /**
       * @param onNewLine - If defined, called separately with the start position of
       *   each new line (in `parse()`, including the start of input).
       */
      constructor(onNewLine) {
        this.atNewLine = true;
        this.atScalar = false;
        this.indent = 0;
        this.offset = 0;
        this.onKeyLine = false;
        this.stack = [];
        this.source = "";
        this.type = "";
        this.lexer = new lexer.Lexer();
        this.onNewLine = onNewLine;
      }
      /**
       * Parse `source` as a YAML stream.
       * If `incomplete`, a part of the last line may be left as a buffer for the next call.
       *
       * Errors are not thrown, but yielded as `{ type: 'error', message }` tokens.
       *
       * @returns A generator of tokens representing each directive, document, and other structure.
       */
      *parse(source, incomplete = false) {
        if (this.onNewLine && this.offset === 0)
          this.onNewLine(0);
        for (const lexeme of this.lexer.lex(source, incomplete))
          yield* this.next(lexeme);
        if (!incomplete)
          yield* this.end();
      }
      /**
       * Advance the parser by the `source` of one lexical token.
       */
      *next(source) {
        this.source = source;
        if (node_process.env.LOG_TOKENS)
          console.log("|", cst.prettyToken(source));
        if (this.atScalar) {
          this.atScalar = false;
          yield* this.step();
          this.offset += source.length;
          return;
        }
        const type = cst.tokenType(source);
        if (!type) {
          const message = `Not a YAML token: ${source}`;
          yield* this.pop({ type: "error", offset: this.offset, message, source });
          this.offset += source.length;
        } else if (type === "scalar") {
          this.atNewLine = false;
          this.atScalar = true;
          this.type = "scalar";
        } else {
          this.type = type;
          yield* this.step();
          switch (type) {
            case "newline":
              this.atNewLine = true;
              this.indent = 0;
              if (this.onNewLine)
                this.onNewLine(this.offset + source.length);
              break;
            case "space":
              if (this.atNewLine && source[0] === " ")
                this.indent += source.length;
              break;
            case "explicit-key-ind":
            case "map-value-ind":
            case "seq-item-ind":
              if (this.atNewLine)
                this.indent += source.length;
              break;
            case "doc-mode":
            case "flow-error-end":
              return;
            default:
              this.atNewLine = false;
          }
          this.offset += source.length;
        }
      }
      /** Call at end of input to push out any remaining constructions */
      *end() {
        while (this.stack.length > 0)
          yield* this.pop();
      }
      get sourceToken() {
        const st = {
          type: this.type,
          offset: this.offset,
          indent: this.indent,
          source: this.source
        };
        return st;
      }
      *step() {
        const top = this.peek(1);
        if (this.type === "doc-end" && top?.type !== "doc-end") {
          while (this.stack.length > 0)
            yield* this.pop();
          this.stack.push({
            type: "doc-end",
            offset: this.offset,
            source: this.source
          });
          return;
        }
        if (!top)
          return yield* this.stream();
        switch (top.type) {
          case "document":
            return yield* this.document(top);
          case "alias":
          case "scalar":
          case "single-quoted-scalar":
          case "double-quoted-scalar":
            return yield* this.scalar(top);
          case "block-scalar":
            return yield* this.blockScalar(top);
          case "block-map":
            return yield* this.blockMap(top);
          case "block-seq":
            return yield* this.blockSequence(top);
          case "flow-collection":
            return yield* this.flowCollection(top);
          case "doc-end":
            return yield* this.documentEnd(top);
        }
        yield* this.pop();
      }
      peek(n) {
        return this.stack[this.stack.length - n];
      }
      *pop(error) {
        const token = error ?? this.stack.pop();
        if (!token) {
          const message = "Tried to pop an empty stack";
          yield { type: "error", offset: this.offset, source: "", message };
        } else if (this.stack.length === 0) {
          yield token;
        } else {
          const top = this.peek(1);
          if (token.type === "block-scalar") {
            token.indent = "indent" in top ? top.indent : 0;
          } else if (token.type === "flow-collection" && top.type === "document") {
            token.indent = 0;
          }
          if (token.type === "flow-collection")
            fixFlowSeqItems(token);
          switch (top.type) {
            case "document":
              top.value = token;
              break;
            case "block-scalar":
              top.props.push(token);
              break;
            case "block-map": {
              const it = top.items[top.items.length - 1];
              if (it.value) {
                top.items.push({ start: [], key: token, sep: [] });
                this.onKeyLine = true;
                return;
              } else if (it.sep) {
                it.value = token;
              } else {
                Object.assign(it, { key: token, sep: [] });
                this.onKeyLine = !it.explicitKey;
                return;
              }
              break;
            }
            case "block-seq": {
              const it = top.items[top.items.length - 1];
              if (it.value)
                top.items.push({ start: [], value: token });
              else
                it.value = token;
              break;
            }
            case "flow-collection": {
              const it = top.items[top.items.length - 1];
              if (!it || it.value)
                top.items.push({ start: [], key: token, sep: [] });
              else if (it.sep)
                it.value = token;
              else
                Object.assign(it, { key: token, sep: [] });
              return;
            }
            /* istanbul ignore next should not happen */
            default:
              yield* this.pop();
              yield* this.pop(token);
          }
          if ((top.type === "document" || top.type === "block-map" || top.type === "block-seq") && (token.type === "block-map" || token.type === "block-seq")) {
            const last = token.items[token.items.length - 1];
            if (last && !last.sep && !last.value && last.start.length > 0 && findNonEmptyIndex(last.start) === -1 && (token.indent === 0 || last.start.every((st) => st.type !== "comment" || st.indent < token.indent))) {
              if (top.type === "document")
                top.end = last.start;
              else
                top.items.push({ start: last.start });
              token.items.splice(-1, 1);
            }
          }
        }
      }
      *stream() {
        switch (this.type) {
          case "directive-line":
            yield { type: "directive", offset: this.offset, source: this.source };
            return;
          case "byte-order-mark":
          case "space":
          case "comment":
          case "newline":
            yield this.sourceToken;
            return;
          case "doc-mode":
          case "doc-start": {
            const doc = {
              type: "document",
              offset: this.offset,
              start: []
            };
            if (this.type === "doc-start")
              doc.start.push(this.sourceToken);
            this.stack.push(doc);
            return;
          }
        }
        yield {
          type: "error",
          offset: this.offset,
          message: `Unexpected ${this.type} token in YAML stream`,
          source: this.source
        };
      }
      *document(doc) {
        if (doc.value)
          return yield* this.lineEnd(doc);
        switch (this.type) {
          case "doc-start": {
            if (findNonEmptyIndex(doc.start) !== -1) {
              yield* this.pop();
              yield* this.step();
            } else
              doc.start.push(this.sourceToken);
            return;
          }
          case "anchor":
          case "tag":
          case "space":
          case "comment":
          case "newline":
            doc.start.push(this.sourceToken);
            return;
        }
        const bv = this.startBlockValue(doc);
        if (bv)
          this.stack.push(bv);
        else {
          yield {
            type: "error",
            offset: this.offset,
            message: `Unexpected ${this.type} token in YAML document`,
            source: this.source
          };
        }
      }
      *scalar(scalar) {
        if (this.type === "map-value-ind") {
          const prev = getPrevProps(this.peek(2));
          const start = getFirstKeyStartProps(prev);
          let sep;
          if (scalar.end) {
            sep = scalar.end;
            sep.push(this.sourceToken);
            delete scalar.end;
          } else
            sep = [this.sourceToken];
          const map = {
            type: "block-map",
            offset: scalar.offset,
            indent: scalar.indent,
            items: [{ start, key: scalar, sep }]
          };
          this.onKeyLine = true;
          this.stack[this.stack.length - 1] = map;
        } else
          yield* this.lineEnd(scalar);
      }
      *blockScalar(scalar) {
        switch (this.type) {
          case "space":
          case "comment":
          case "newline":
            scalar.props.push(this.sourceToken);
            return;
          case "scalar":
            scalar.source = this.source;
            this.atNewLine = true;
            this.indent = 0;
            if (this.onNewLine) {
              let nl = this.source.indexOf("\n") + 1;
              while (nl !== 0) {
                this.onNewLine(this.offset + nl);
                nl = this.source.indexOf("\n", nl) + 1;
              }
            }
            yield* this.pop();
            break;
          /* istanbul ignore next should not happen */
          default:
            yield* this.pop();
            yield* this.step();
        }
      }
      *blockMap(map) {
        const it = map.items[map.items.length - 1];
        switch (this.type) {
          case "newline":
            this.onKeyLine = false;
            if (it.value) {
              const end = "end" in it.value ? it.value.end : void 0;
              const last = Array.isArray(end) ? end[end.length - 1] : void 0;
              if (last?.type === "comment")
                end?.push(this.sourceToken);
              else
                map.items.push({ start: [this.sourceToken] });
            } else if (it.sep) {
              it.sep.push(this.sourceToken);
            } else {
              it.start.push(this.sourceToken);
            }
            return;
          case "space":
          case "comment":
            if (it.value) {
              map.items.push({ start: [this.sourceToken] });
            } else if (it.sep) {
              it.sep.push(this.sourceToken);
            } else {
              if (this.atIndentedComment(it.start, map.indent)) {
                const prev = map.items[map.items.length - 2];
                const end = prev?.value?.end;
                if (Array.isArray(end)) {
                  arrayPushArray(end, it.start);
                  end.push(this.sourceToken);
                  map.items.pop();
                  return;
                }
              }
              it.start.push(this.sourceToken);
            }
            return;
        }
        if (this.indent >= map.indent) {
          const atMapIndent = !this.onKeyLine && this.indent === map.indent;
          const atNextItem = atMapIndent && (it.sep || it.explicitKey) && this.type !== "seq-item-ind";
          let start = [];
          if (atNextItem && it.sep && !it.value) {
            const nl = [];
            for (let i = 0; i < it.sep.length; ++i) {
              const st = it.sep[i];
              switch (st.type) {
                case "newline":
                  nl.push(i);
                  break;
                case "space":
                  break;
                case "comment":
                  if (st.indent > map.indent)
                    nl.length = 0;
                  break;
                default:
                  nl.length = 0;
              }
            }
            if (nl.length >= 2)
              start = it.sep.splice(nl[1]);
          }
          switch (this.type) {
            case "anchor":
            case "tag":
              if (atNextItem || it.value) {
                start.push(this.sourceToken);
                map.items.push({ start });
                this.onKeyLine = true;
              } else if (it.sep) {
                it.sep.push(this.sourceToken);
              } else {
                it.start.push(this.sourceToken);
              }
              return;
            case "explicit-key-ind":
              if (!it.sep && !it.explicitKey) {
                it.start.push(this.sourceToken);
                it.explicitKey = true;
              } else if (atNextItem || it.value) {
                start.push(this.sourceToken);
                map.items.push({ start, explicitKey: true });
              } else {
                this.stack.push({
                  type: "block-map",
                  offset: this.offset,
                  indent: this.indent,
                  items: [{ start: [this.sourceToken], explicitKey: true }]
                });
              }
              this.onKeyLine = true;
              return;
            case "map-value-ind":
              if (it.explicitKey) {
                if (!it.sep) {
                  if (includesToken(it.start, "newline")) {
                    Object.assign(it, { key: null, sep: [this.sourceToken] });
                  } else {
                    const start2 = getFirstKeyStartProps(it.start);
                    this.stack.push({
                      type: "block-map",
                      offset: this.offset,
                      indent: this.indent,
                      items: [{ start: start2, key: null, sep: [this.sourceToken] }]
                    });
                  }
                } else if (it.value) {
                  map.items.push({ start: [], key: null, sep: [this.sourceToken] });
                } else if (includesToken(it.sep, "map-value-ind")) {
                  this.stack.push({
                    type: "block-map",
                    offset: this.offset,
                    indent: this.indent,
                    items: [{ start, key: null, sep: [this.sourceToken] }]
                  });
                } else if (isFlowToken(it.key) && !includesToken(it.sep, "newline")) {
                  const start2 = getFirstKeyStartProps(it.start);
                  const key = it.key;
                  const sep = it.sep;
                  sep.push(this.sourceToken);
                  delete it.key;
                  delete it.sep;
                  this.stack.push({
                    type: "block-map",
                    offset: this.offset,
                    indent: this.indent,
                    items: [{ start: start2, key, sep }]
                  });
                } else if (start.length > 0) {
                  it.sep = it.sep.concat(start, this.sourceToken);
                } else {
                  it.sep.push(this.sourceToken);
                }
              } else {
                if (!it.sep) {
                  Object.assign(it, { key: null, sep: [this.sourceToken] });
                } else if (it.value || atNextItem) {
                  map.items.push({ start, key: null, sep: [this.sourceToken] });
                } else if (includesToken(it.sep, "map-value-ind")) {
                  this.stack.push({
                    type: "block-map",
                    offset: this.offset,
                    indent: this.indent,
                    items: [{ start: [], key: null, sep: [this.sourceToken] }]
                  });
                } else {
                  it.sep.push(this.sourceToken);
                }
              }
              this.onKeyLine = true;
              return;
            case "alias":
            case "scalar":
            case "single-quoted-scalar":
            case "double-quoted-scalar": {
              const fs = this.flowScalar(this.type);
              if (atNextItem || it.value) {
                map.items.push({ start, key: fs, sep: [] });
                this.onKeyLine = true;
              } else if (it.sep) {
                this.stack.push(fs);
              } else {
                Object.assign(it, { key: fs, sep: [] });
                this.onKeyLine = true;
              }
              return;
            }
            default: {
              const bv = this.startBlockValue(map);
              if (bv) {
                if (bv.type === "block-seq") {
                  if (!it.explicitKey && it.sep && !includesToken(it.sep, "newline")) {
                    yield* this.pop({
                      type: "error",
                      offset: this.offset,
                      message: "Unexpected block-seq-ind on same line with key",
                      source: this.source
                    });
                    return;
                  }
                } else if (atMapIndent) {
                  map.items.push({ start });
                }
                this.stack.push(bv);
                return;
              }
            }
          }
        }
        yield* this.pop();
        yield* this.step();
      }
      *blockSequence(seq) {
        const it = seq.items[seq.items.length - 1];
        switch (this.type) {
          case "newline":
            if (it.value) {
              const end = "end" in it.value ? it.value.end : void 0;
              const last = Array.isArray(end) ? end[end.length - 1] : void 0;
              if (last?.type === "comment")
                end?.push(this.sourceToken);
              else
                seq.items.push({ start: [this.sourceToken] });
            } else
              it.start.push(this.sourceToken);
            return;
          case "space":
          case "comment":
            if (it.value)
              seq.items.push({ start: [this.sourceToken] });
            else {
              if (this.atIndentedComment(it.start, seq.indent)) {
                const prev = seq.items[seq.items.length - 2];
                const end = prev?.value?.end;
                if (Array.isArray(end)) {
                  arrayPushArray(end, it.start);
                  end.push(this.sourceToken);
                  seq.items.pop();
                  return;
                }
              }
              it.start.push(this.sourceToken);
            }
            return;
          case "anchor":
          case "tag":
            if (it.value || this.indent <= seq.indent)
              break;
            it.start.push(this.sourceToken);
            return;
          case "seq-item-ind":
            if (this.indent !== seq.indent)
              break;
            if (it.value || includesToken(it.start, "seq-item-ind"))
              seq.items.push({ start: [this.sourceToken] });
            else
              it.start.push(this.sourceToken);
            return;
        }
        if (this.indent > seq.indent) {
          const bv = this.startBlockValue(seq);
          if (bv) {
            this.stack.push(bv);
            return;
          }
        }
        yield* this.pop();
        yield* this.step();
      }
      *flowCollection(fc) {
        const it = fc.items[fc.items.length - 1];
        if (this.type === "flow-error-end") {
          let top;
          do {
            yield* this.pop();
            top = this.peek(1);
          } while (top?.type === "flow-collection");
        } else if (fc.end.length === 0) {
          switch (this.type) {
            case "comma":
            case "explicit-key-ind":
              if (!it || it.sep)
                fc.items.push({ start: [this.sourceToken] });
              else
                it.start.push(this.sourceToken);
              return;
            case "map-value-ind":
              if (!it || it.value)
                fc.items.push({ start: [], key: null, sep: [this.sourceToken] });
              else if (it.sep)
                it.sep.push(this.sourceToken);
              else
                Object.assign(it, { key: null, sep: [this.sourceToken] });
              return;
            case "space":
            case "comment":
            case "newline":
            case "anchor":
            case "tag":
              if (!it || it.value)
                fc.items.push({ start: [this.sourceToken] });
              else if (it.sep)
                it.sep.push(this.sourceToken);
              else
                it.start.push(this.sourceToken);
              return;
            case "alias":
            case "scalar":
            case "single-quoted-scalar":
            case "double-quoted-scalar": {
              const fs = this.flowScalar(this.type);
              if (!it || it.value)
                fc.items.push({ start: [], key: fs, sep: [] });
              else if (it.sep)
                this.stack.push(fs);
              else
                Object.assign(it, { key: fs, sep: [] });
              return;
            }
            case "flow-map-end":
            case "flow-seq-end":
              fc.end.push(this.sourceToken);
              return;
          }
          const bv = this.startBlockValue(fc);
          if (bv)
            this.stack.push(bv);
          else {
            yield* this.pop();
            yield* this.step();
          }
        } else {
          const parent = this.peek(2);
          if (parent.type === "block-map" && (this.type === "map-value-ind" && parent.indent === fc.indent || this.type === "newline" && !parent.items[parent.items.length - 1].sep)) {
            yield* this.pop();
            yield* this.step();
          } else if (this.type === "map-value-ind" && parent.type !== "flow-collection") {
            const prev = getPrevProps(parent);
            const start = getFirstKeyStartProps(prev);
            fixFlowSeqItems(fc);
            const sep = fc.end.splice(1, fc.end.length);
            sep.push(this.sourceToken);
            const map = {
              type: "block-map",
              offset: fc.offset,
              indent: fc.indent,
              items: [{ start, key: fc, sep }]
            };
            this.onKeyLine = true;
            this.stack[this.stack.length - 1] = map;
          } else {
            yield* this.lineEnd(fc);
          }
        }
      }
      flowScalar(type) {
        if (this.onNewLine) {
          let nl = this.source.indexOf("\n") + 1;
          while (nl !== 0) {
            this.onNewLine(this.offset + nl);
            nl = this.source.indexOf("\n", nl) + 1;
          }
        }
        return {
          type,
          offset: this.offset,
          indent: this.indent,
          source: this.source
        };
      }
      startBlockValue(parent) {
        switch (this.type) {
          case "alias":
          case "scalar":
          case "single-quoted-scalar":
          case "double-quoted-scalar":
            return this.flowScalar(this.type);
          case "block-scalar-header":
            return {
              type: "block-scalar",
              offset: this.offset,
              indent: this.indent,
              props: [this.sourceToken],
              source: ""
            };
          case "flow-map-start":
          case "flow-seq-start":
            return {
              type: "flow-collection",
              offset: this.offset,
              indent: this.indent,
              start: this.sourceToken,
              items: [],
              end: []
            };
          case "seq-item-ind":
            return {
              type: "block-seq",
              offset: this.offset,
              indent: this.indent,
              items: [{ start: [this.sourceToken] }]
            };
          case "explicit-key-ind": {
            this.onKeyLine = true;
            const prev = getPrevProps(parent);
            const start = getFirstKeyStartProps(prev);
            start.push(this.sourceToken);
            return {
              type: "block-map",
              offset: this.offset,
              indent: this.indent,
              items: [{ start, explicitKey: true }]
            };
          }
          case "map-value-ind": {
            this.onKeyLine = true;
            const prev = getPrevProps(parent);
            const start = getFirstKeyStartProps(prev);
            return {
              type: "block-map",
              offset: this.offset,
              indent: this.indent,
              items: [{ start, key: null, sep: [this.sourceToken] }]
            };
          }
        }
        return null;
      }
      atIndentedComment(start, indent) {
        if (this.type !== "comment")
          return false;
        if (this.indent <= indent)
          return false;
        return start.every((st) => st.type === "newline" || st.type === "space");
      }
      *documentEnd(docEnd) {
        if (this.type !== "doc-mode") {
          if (docEnd.end)
            docEnd.end.push(this.sourceToken);
          else
            docEnd.end = [this.sourceToken];
          if (this.type === "newline")
            yield* this.pop();
        }
      }
      *lineEnd(token) {
        switch (this.type) {
          case "comma":
          case "doc-start":
          case "doc-end":
          case "flow-seq-end":
          case "flow-map-end":
          case "map-value-ind":
            yield* this.pop();
            yield* this.step();
            break;
          case "newline":
            this.onKeyLine = false;
          // fallthrough
          case "space":
          case "comment":
          default:
            if (token.end)
              token.end.push(this.sourceToken);
            else
              token.end = [this.sourceToken];
            if (this.type === "newline")
              yield* this.pop();
        }
      }
    };
    exports.Parser = Parser2;
  }
});

// node_modules/yaml/dist/public-api.js
var require_public_api = __commonJS({
  "node_modules/yaml/dist/public-api.js"(exports) {
    "use strict";
    var composer = require_composer();
    var Document = require_Document();
    var errors = require_errors();
    var log = require_log();
    var identity = require_identity();
    var lineCounter = require_line_counter();
    var parser = require_parser();
    function parseOptions(options) {
      const prettyErrors = options.prettyErrors !== false;
      const lineCounter$1 = options.lineCounter || prettyErrors && new lineCounter.LineCounter() || null;
      return { lineCounter: lineCounter$1, prettyErrors };
    }
    function parseAllDocuments(source, options = {}) {
      const { lineCounter: lineCounter2, prettyErrors } = parseOptions(options);
      const parser$1 = new parser.Parser(lineCounter2?.addNewLine);
      const composer$1 = new composer.Composer(options);
      const docs = Array.from(composer$1.compose(parser$1.parse(source)));
      if (prettyErrors && lineCounter2)
        for (const doc of docs) {
          doc.errors.forEach(errors.prettifyError(source, lineCounter2));
          doc.warnings.forEach(errors.prettifyError(source, lineCounter2));
        }
      if (docs.length > 0)
        return docs;
      return Object.assign([], { empty: true }, composer$1.streamInfo());
    }
    function parseDocument3(source, options = {}) {
      const { lineCounter: lineCounter2, prettyErrors } = parseOptions(options);
      const parser$1 = new parser.Parser(lineCounter2?.addNewLine);
      const composer$1 = new composer.Composer(options);
      let doc = null;
      for (const _doc of composer$1.compose(parser$1.parse(source), true, source.length)) {
        if (!doc)
          doc = _doc;
        else if (doc.options.logLevel !== "silent") {
          doc.errors.push(new errors.YAMLParseError(_doc.range.slice(0, 2), "MULTIPLE_DOCS", "Source contains multiple documents; please use YAML.parseAllDocuments()"));
          break;
        }
      }
      if (prettyErrors && lineCounter2) {
        doc.errors.forEach(errors.prettifyError(source, lineCounter2));
        doc.warnings.forEach(errors.prettifyError(source, lineCounter2));
      }
      return doc;
    }
    function parse3(src, reviver, options) {
      let _reviver = void 0;
      if (typeof reviver === "function") {
        _reviver = reviver;
      } else if (options === void 0 && reviver && typeof reviver === "object") {
        options = reviver;
      }
      const doc = parseDocument3(src, options);
      if (!doc)
        return null;
      doc.warnings.forEach((warning) => log.warn(doc.options.logLevel, warning));
      if (doc.errors.length > 0) {
        if (doc.options.logLevel !== "silent")
          throw doc.errors[0];
        else
          doc.errors = [];
      }
      return doc.toJS(Object.assign({ reviver: _reviver }, options));
    }
    function stringify(value, replacer, options) {
      let _replacer = null;
      if (typeof replacer === "function" || Array.isArray(replacer)) {
        _replacer = replacer;
      } else if (options === void 0 && replacer) {
        options = replacer;
      }
      if (typeof options === "string")
        options = options.length;
      if (typeof options === "number") {
        const indent = Math.round(options);
        options = indent < 1 ? void 0 : indent > 8 ? { indent: 8 } : { indent };
      }
      if (value === void 0) {
        const { keepUndefined } = options ?? replacer ?? {};
        if (!keepUndefined)
          return void 0;
      }
      if (identity.isDocument(value) && !_replacer)
        return value.toString(options);
      return new Document.Document(value, _replacer, options).toString(options);
    }
    exports.parse = parse3;
    exports.parseAllDocuments = parseAllDocuments;
    exports.parseDocument = parseDocument3;
    exports.stringify = stringify;
  }
});

// node_modules/yaml/dist/index.js
var require_dist = __commonJS({
  "node_modules/yaml/dist/index.js"(exports) {
    "use strict";
    var composer = require_composer();
    var Document = require_Document();
    var Schema = require_Schema();
    var errors = require_errors();
    var Alias = require_Alias();
    var identity = require_identity();
    var Pair = require_Pair();
    var Scalar2 = require_Scalar();
    var YAMLMap = require_YAMLMap();
    var YAMLSeq = require_YAMLSeq();
    var cst = require_cst();
    var lexer = require_lexer();
    var lineCounter = require_line_counter();
    var parser = require_parser();
    var publicApi = require_public_api();
    var visit = require_visit();
    exports.Composer = composer.Composer;
    exports.Document = Document.Document;
    exports.Schema = Schema.Schema;
    exports.YAMLError = errors.YAMLError;
    exports.YAMLParseError = errors.YAMLParseError;
    exports.YAMLWarning = errors.YAMLWarning;
    exports.Alias = Alias.Alias;
    exports.isAlias = identity.isAlias;
    exports.isCollection = identity.isCollection;
    exports.isDocument = identity.isDocument;
    exports.isMap = identity.isMap;
    exports.isNode = identity.isNode;
    exports.isPair = identity.isPair;
    exports.isScalar = identity.isScalar;
    exports.isSeq = identity.isSeq;
    exports.Pair = Pair.Pair;
    exports.Scalar = Scalar2.Scalar;
    exports.YAMLMap = YAMLMap.YAMLMap;
    exports.YAMLSeq = YAMLSeq.YAMLSeq;
    exports.CST = cst;
    exports.Lexer = lexer.Lexer;
    exports.LineCounter = lineCounter.LineCounter;
    exports.Parser = parser.Parser;
    exports.parse = publicApi.parse;
    exports.parseAllDocuments = publicApi.parseAllDocuments;
    exports.parseDocument = publicApi.parseDocument;
    exports.stringify = publicApi.stringify;
    exports.visit = visit.visit;
    exports.visitAsync = visit.visitAsync;
  }
});

// gate-checker/src/cli.ts
import { appendFileSync, existsSync as existsSync4, readFileSync as readFileSync3, realpathSync, statSync as statSync2 } from "node:fs";
import { dirname as dirname3, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

// gate-checker/src/artifacts.ts
import { posix } from "node:path";

// gate-checker/src/ears.ts
var CONDITIONS = [
  ["とき", "イベント"],
  ["間", "状態"],
  ["場合", "異常"]
];
var END = "こと。";
function checkEars(value) {
  const text = value.trim();
  const fail = (reason) => ({ ok: false, reason });
  if (text === "") return fail("文がありません");
  if (!text.endsWith(END)) return fail("文が「こと。」で終わっていません");
  if (text.indexOf("。") !== text.length - 1)
    return fail("「。」が文の末尾の 1 つだけではありません");
  const comma = text.indexOf("、");
  if (comma < 0) return fail("読点（、）がありません");
  const head = text.slice(0, comma).trim();
  const rest = text.slice(comma + 1);
  if (head.endsWith("は")) {
    return subjectOk(head) ? response(rest, "常時") : fail("主語がありません");
  }
  const condition = CONDITIONS.find(([word2]) => head.endsWith(word2));
  if (!condition) {
    return fail(
      "最初の読点の前が「とき」「間」「場合」「は」のどれでも終わっていません（条件と主語には読点を入れない）"
    );
  }
  const [word, type] = condition;
  if (head.slice(0, -word.length).trim() === "")
    return fail(`「${word}」の前に${type}の条件がありません`);
  const next = rest.indexOf("、");
  const subject = next < 0 ? "" : rest.slice(0, next).trim();
  if (!subject.endsWith("は") || !subjectOk(subject)) {
    return fail("条件の後に「<主語>は、」がありません（主語には読点を入れない）");
  }
  return response(rest.slice(next + 1), type);
}
var subjectOk = (subject) => subject.slice(0, -1).trim() !== "";
function response(rest, type) {
  return rest.slice(0, -END.length).trim() === "" ? { ok: false, reason: "「こと。」の前に応答がありません" } : { ok: true, type };
}

// gate-checker/src/files.ts
import { existsSync, globSync, readdirSync, readFileSync, statSync } from "node:fs";
import { basename, extname, join } from "node:path";
var toPosix = (p) => p.replace(/\\/g, "/");
var stemOf = (file) => basename(file, extname(file));
function globFiles(root, patterns) {
  const out = /* @__PURE__ */ new Set();
  for (const pattern of patterns) {
    for (const p of globSync(pattern, { cwd: root })) {
      const rel = toPosix(p);
      if (statSync(join(root, rel)).isFile()) out.add(rel);
    }
  }
  return [...out].sort();
}
var exists = (root, rel) => existsSync(join(root, rel));
var readText = (root, rel) => readFileSync(join(root, rel), "utf8");
function isDirectory(root, rel) {
  const p = join(root, rel);
  return existsSync(p) && statSync(p).isDirectory();
}
function listDirectories(root, rel) {
  if (!isDirectory(root, rel)) return [];
  return readdirSync(join(root, rel), { withFileTypes: true }).filter((e) => e.isDirectory() && !e.name.startsWith(".")).map((e) => e.name).sort();
}
var isGlob = (p) => /[*?[\]{}]/.test(p);
function pathResolves(root, rel) {
  if (isGlob(rel)) return globSync(rel, { cwd: root }).length > 0;
  return exists(root, rel);
}
function matchesAny(rel, patterns) {
  return patterns.some((p) => globToRegExp(p).test(rel));
}
var REGEXP_SPECIAL = /* @__PURE__ */ new Set([".", "+", "^", "$", "{", "}", "(", ")", "|", "[", "]", "\\"]);
function globToRegExp(pattern) {
  let re = "";
  for (let i = 0; i < pattern.length; i++) {
    const c = pattern.charAt(i);
    if (c === "*") {
      if (pattern.charAt(i + 1) === "*") {
        if (pattern.charAt(i + 2) === "/") {
          re += "(?:.*/)?";
          i += 2;
        } else {
          re += ".*";
          i += 1;
        }
      } else re += "[^/]*";
    } else if (c === "?") re += "[^/]";
    else re += REGEXP_SPECIAL.has(c) ? `\\${c}` : c;
  }
  return new RegExp(`^${re}$`);
}

// gate-checker/src/markdown.ts
var FENCE = /^\s{0,3}(`{3,}|~{3,})\s*([^\s`]*)/;
var HEADING = /^\s{0,3}(#{1,6})\s+(.*?)\s*#*\s*$/;
var PLACEHOLDER = /\{\{[^{}]*\}\}/g;
var CODE_SPAN = /(?<![`\\])(`+)(?!`)(.+?)(?<!`)\1(?!`)/g;
function stripHtmlComments(text) {
  return text.replace(/\r\n?/g, "\n").replace(/<!--[\s\S]*?-->/g, (m) => m.replace(/[^\n]/g, " "));
}
function parseMarkdown(text) {
  const lines = stripHtmlComments(text).split("\n");
  const inFence = [];
  const headings = [];
  const blocks = [];
  let fence = null;
  let block;
  lines.forEach((line, i) => {
    const m = FENCE.exec(line);
    if (fence !== null) {
      inFence.push(true);
      if (m?.[1] && m[1][0] === fence[0] && m[1].length >= fence.length) {
        fence = null;
        if (block) block.endLine = i + 1;
      } else if (block && block.firstWord === "" && line.trim() !== "") {
        block.firstWord = line.trim().split(/\s+/)[0] ?? "";
      }
      return;
    }
    if (m?.[1]) {
      fence = m[1];
      block = { line: i + 1, endLine: lines.length, language: m[2] ?? "", firstWord: "" };
      blocks.push(block);
      inFence.push(true);
      return;
    }
    inFence.push(false);
    const h = HEADING.exec(line);
    if (h?.[1] && h[2] !== void 0) {
      headings.push({ level: h[1].length, text: h[2].trim(), line: i + 1 });
    }
  });
  return { lines, inFence, headings, blocks };
}
function sectionOf(doc, heading) {
  const idx = doc.headings.indexOf(heading);
  const next = doc.headings.slice(idx + 1).find((h) => h.level <= heading.level);
  return {
    heading,
    startLine: heading.line + 1,
    endLine: next ? next.line - 1 : doc.lines.length
  };
}
function findSection(doc, name) {
  const heading = doc.headings.find((h) => h.text === name);
  return heading ? sectionOf(doc, heading) : void 0;
}
function childSections(doc, section) {
  return doc.headings.filter(
    (h) => h.line > section.heading.line && h.line <= section.endLine && h.level === section.heading.level + 1
  ).map((h) => sectionOf(doc, h));
}
var blocksIn = (doc, section) => doc.blocks.filter((b) => b.line >= section.startLine && b.line <= section.endLine);
function firstContentLine(doc, section) {
  const headingLines = new Set(doc.headings.map((h) => h.line));
  for (let line = section.startLine; line <= section.endLine; line++) {
    if (headingLines.has(line)) continue;
    const text = (doc.lines[line - 1] ?? "").trim();
    if (text !== "") return text;
  }
  return void 0;
}
function sectionHasContent(doc, section) {
  const headingLines = new Set(doc.headings.map((h) => h.line));
  for (let line = section.startLine; line <= section.endLine; line++) {
    if (headingLines.has(line)) continue;
    if ((doc.lines[line - 1] ?? "").trim() !== "") return true;
  }
  return false;
}
function splitRow(line) {
  let s = line.trim();
  if (s.startsWith("|")) s = s.slice(1);
  if (s.endsWith("|") && !s.endsWith("\\|")) s = s.slice(0, -1);
  return s.split(/(?<!\\)\|/).map((c) => c.trim().replace(/\\\|/g, "|"));
}
var unquoteCell = (cell) => cell.trim().replace(/^`([^`]*)`$/, "$1").trim();
var isTableLine = (line) => /^\s*\|/.test(line);
var isSeparator = (line) => isTableLine(line) && splitRow(line).every((c) => /^:?-{3,}:?$/.test(c));
function parseTables(doc, section) {
  const start = section ? section.startLine : 1;
  const end = section ? section.endLine : doc.lines.length;
  const tables = [];
  let line = start;
  while (line <= end) {
    const text = doc.lines[line - 1] ?? "";
    const next = doc.lines[line] ?? "";
    if (!doc.inFence[line - 1] && isTableLine(text) && line + 1 <= end && isSeparator(next)) {
      const table = { header: splitRow(text), rows: [], line };
      line += 2;
      while (line <= end && !doc.inFence[line - 1] && isTableLine(doc.lines[line - 1] ?? "")) {
        table.rows.push({ cells: splitRow(doc.lines[line - 1] ?? ""), line });
        line++;
      }
      tables.push(table);
      continue;
    }
    line++;
  }
  return tables;
}
function tableHeaderAt(doc, line, column, tables = parseTables(doc)) {
  const table = tables.find((t) => t.rows.some((r) => r.line === line));
  if (!table) return void 0;
  const text = doc.lines[line - 1] ?? "";
  let cell = -1;
  for (let i = 0; i < column - 1 && i < text.length; i++) {
    if (text[i] === "|" && text[i - 1] !== "\\") cell++;
  }
  return cell >= 0 ? table.header[cell] : void 0;
}
var escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function findFields(doc, key, section) {
  const re = new RegExp(
    `^\\s*[-*]\\s+(?:\\*\\*)?${escapeRegExp(key)}(?:\\*\\*)?\\s*[:：]\\s*(.*)$`
  );
  const start = section ? section.startLine : 1;
  const end = section ? section.endLine : doc.lines.length;
  const fields = [];
  for (let line = start; line <= end; line++) {
    if (doc.inFence[line - 1]) continue;
    const m = re.exec(doc.lines[line - 1] ?? "");
    if (m) fields.push({ key, value: (m[1] ?? "").trim(), line });
  }
  return fields;
}
function findPlaceholders(lines) {
  const found = [];
  lines.forEach((l, i) => {
    for (const m of l.matchAll(PLACEHOLDER)) found.push({ text: m[0], line: i + 1 });
  });
  return found;
}
function maskInlineCode(line) {
  return line.replace(CODE_SPAN, (m) => " ".repeat(m.length));
}
var TOOL_CALL_TAG = /^\s*<(?:\/(?:[A-Za-z_][\w.-]*:)?(?:invoke|parameter|content|function_calls)|(?:[A-Za-z_][\w.-]*:)?(?:invoke|parameter|content|function_calls)(?:\s[^<>]*)?)>\s*$/;
function findToolCallTags(doc) {
  const found = [];
  doc.lines.forEach((l, i) => {
    if (!doc.inFence[i] && TOOL_CALL_TAG.test(l)) found.push({ text: l.trim(), line: i + 1 });
  });
  return found;
}
function findMarkdownPlaceholders(doc) {
  const found = [];
  doc.lines.forEach((l, i) => {
    if (doc.inFence[i]) return;
    for (const m of maskInlineCode(l).matchAll(PLACEHOLDER)) {
      found.push({ text: l.slice(m.index, m.index + m[0].length), line: i + 1 });
    }
  });
  return found;
}

// gate-checker/src/artifacts.ts
var INPUT_SOURCE = "（入力）";
var DEFAULT_CONTEXT = { gate: true };
function readCell(root, ref) {
  if (!exists(root, ref.file)) return void 0;
  const doc = parseMarkdown(readText(root, ref.file));
  const section = findSection(doc, ref.section);
  if (!section) return void 0;
  const table = parseTables(doc, section).find(
    (t) => t.header.includes(ref.key.column) && t.header.includes(ref.column)
  );
  if (!table) return void 0;
  const ki = table.header.indexOf(ref.key.column);
  const vi = table.header.indexOf(ref.column);
  const row = table.rows.find((r) => unquoteCell(r.cells[ki] ?? "") === ref.key.equals);
  return row ? unquoteCell(row.cells[vi] ?? "") : void 0;
}
function tableWith(doc, section, columns) {
  const s = findSection(doc, section);
  return s ? parseTables(doc, s).find((t) => columns.every((c) => t.header.includes(c))) : void 0;
}
function columnIn(doc, section, column) {
  const table = tableWith(doc, section, [column]);
  if (!table) return void 0;
  const ci = table.header.indexOf(column);
  return table.rows.map((r) => unquoteCell(r.cells[ci] ?? ""));
}
function readColumn(root, ref) {
  if (!exists(root, ref.file)) return void 0;
  return columnIn(parseMarkdown(readText(root, ref.file)), ref.section, ref.column);
}
function docOf(doc, file, root) {
  if (file === void 0) return doc;
  if (root === void 0 || !exists(root, file)) return void 0;
  return parseMarkdown(readText(root, file));
}
var DATETIME = /^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}$/;
var hasPlaceholder = (v) => /\{\{[^{}]*\}\}/.test(v);
function isRequired(root, rule) {
  const w = rule.requiredWhen;
  if (w) {
    if (!exists(root, w.file)) {
      return {
        required: false,
        reason: `${w.file} が無いため条件「${w.key}: ${w.equals}」を判定できない`
      };
    }
    const value = findFields(parseMarkdown(readText(root, w.file)), w.key)[0]?.value;
    return value === w.equals ? { required: true } : { required: false, reason: `${w.file} の「${w.key}」が「${w.equals}」ではない` };
  }
  if (rule.afterGate) return { required: false, reason: "判定の後に作る成果物で、ファイルが無い" };
  return { required: rule.required ?? true };
}
var NO_PREVIOUS = "—（初回）";
function previousCommit(root, file, input) {
  if (!exists(root, file)) return void 0;
  const doc = parseMarkdown(readText(root, file));
  const table = tableWith(doc, "更新履歴", ["入力", "旧コミット"]);
  if (!table) return void 0;
  const ii = table.header.indexOf("入力");
  const oi = table.header.indexOf("旧コミット");
  const row = table.rows.findLast(
    (r) => unquoteCell(r.cells[ii] ?? "").split(/[、,，\s]+/).includes(input)
  );
  if (!row) return void 0;
  const old = unquoteCell(row.cells[oi] ?? "");
  return /^[0-9a-f]{40}$/.test(old) ? old : NO_PREVIOUS;
}
function checkTable(doc, file, t, ctx = DEFAULT_CONTEXT) {
  if (t.gateOnly && !ctx.gate) return [];
  const parent = findSection(doc, t.section);
  if (!parent) return [];
  const targets = t.perSubsection ? childSections(doc, parent) : [parent];
  return targets.flatMap((section) => checkTableIn(doc, file, t, section, ctx));
}
function checkTableIn(doc, file, t, section, ctx) {
  const findings = [];
  const name = section.heading.text;
  const err = (code, message, line) => findings.push({ code, severity: "error", message, file, line });
  const table = parseTables(doc, section).find(
    (tb) => t.columns.every((c) => tb.header.includes(c))
  );
  if (!table) {
    if (t.gateOnly) return findings;
    const first = firstContentLine(doc, section)?.replace(/^[-*]\s+/, "");
    if (t.none && first !== void 0 && t.none.some((w) => first.startsWith(w))) {
      if (t.noneKinds && ctx.ids) {
        const body = doc.lines.slice(section.startLine - 1, section.endLine);
        const found = ctx.ids.tokens(file, body).some((tk) => tk.kind !== null && (t.noneKinds ?? []).includes(tk.kind));
        if (!found) {
          err(
            "table.none.kind",
            `節「${name}」の本文に ${t.noneKinds.join(" / ")} の ID がありません（表を置かないときは理由に書く）`,
            section.heading.line
          );
        }
      }
      return findings;
    }
    const pending = first === void 0 ? void 0 : t.pending?.find((w) => first.startsWith(w));
    if (pending !== void 0) {
      if (ctx.gate) {
        err(
          "table.pending",
          `節「${name}」が「${pending}」です（判定には表${t.none ? `か「${t.none.join("」か「")}」` : ""}が必要）`,
          section.heading.line
        );
      }
      return findings;
    }
    const words = [...t.none ?? [], ...t.pending ?? []];
    const none = words.length > 0 ? `（表を置かないときは「${words.join("」か「")}」で始める）` : "";
    err(
      "table.missing",
      `節「${name}」に列 ${t.columns.join(" / ")} を持つ表がありません${none}`,
      section.heading.line
    );
    return findings;
  }
  const minRows = t.minRows ?? 1;
  if (table.rows.length < minRows) {
    err("table.rows.min", `節「${name}」の表に ${minRows} 行以上必要です`, table.line);
  }
  const col = (column) => table.header.indexOf(column);
  const missingColumn = (column) => err("table.column.missing", `節「${name}」の表に列「${column}」がありません`, table.line);
  for (const column of t.nonEmpty ?? []) {
    const i = col(column);
    if (i < 0) {
      missingColumn(column);
      continue;
    }
    for (const row of table.rows) {
      if ((row.cells[i] ?? "") === "") {
        err("table.cell.empty", `節「${name}」の表の列「${column}」が空欄です`, row.line);
      }
    }
  }
  for (const [column, allowed] of Object.entries(t.allowedValues ?? {})) {
    const i = col(column);
    if (i < 0) {
      missingColumn(column);
      continue;
    }
    for (const row of table.rows) {
      const v = row.cells[i] ?? "";
      if (v === "" || allowed.includes(v)) continue;
      if (t.gateOnly) {
        err(
          "table.cell.gate",
          `節「${name}」の表の列「${column}」が「${v}」です（判定には ${allowed.join(" / ")} が必要）`,
          row.line
        );
      } else {
        err(
          "table.cell.invalid",
          `節「${name}」の表の列「${column}」の値「${v}」は ${allowed.join(" / ")} のいずれでもありません`,
          row.line
        );
      }
    }
  }
  for (const [column, patterns] of Object.entries(t.patterns ?? {})) {
    const i = col(column);
    if (i < 0) {
      missingColumn(column);
      continue;
    }
    for (const row of table.rows) {
      const v = row.cells[i] ?? "";
      if (v === "" || patterns.some((p) => new RegExp(p, "u").test(v))) continue;
      if (t.gateOnly) {
        err(
          "table.cell.gate",
          `節「${name}」の表の列「${column}」が「${v}」です（判定には形式 ${patterns.join(" / ")} が必要）`,
          row.line
        );
        continue;
      }
      err(
        "table.cell.invalid",
        `節「${name}」の表の列「${column}」の値「${v}」が形式 ${patterns.join(" / ")} のどれにも合いません`,
        row.line
      );
    }
  }
  for (const [column, kinds] of Object.entries(t.kinds ?? {})) {
    const i = col(column);
    if (i < 0) {
      missingColumn(column);
      continue;
    }
    if (!ctx.ids) continue;
    for (const row of table.rows) {
      const v = row.cells[i] ?? "";
      if (v === "") continue;
      const instead = t.kindsOrValues?.[column] ?? [];
      if (instead.includes(v)) continue;
      const patterns = t.kindsOrPatterns?.[column] ?? [];
      if (patterns.some((p) => new RegExp(p, "u").test(v))) continue;
      const found = ctx.ids.tokens(file, [v]).some((tk) => tk.kind && kinds.includes(tk.kind));
      if (!found) {
        const alternatives = [
          ...instead.map((w) => `「${w}」`),
          ...patterns.map((p) => `正規表現 ${p} に合う値`)
        ];
        const or = alternatives.length > 0 ? `（または${alternatives.join("か")}）` : "";
        err(
          "table.cell.kind",
          `節「${name}」の表の列「${column}」に ${kinds.join(" / ")} の ID がありません${or}`,
          row.line
        );
      }
    }
  }
  for (const column of t.ears ?? []) {
    const i = col(column);
    if (i < 0) {
      missingColumn(column);
      continue;
    }
    for (const row of table.rows) {
      const v = row.cells[i] ?? "";
      if (v === "" || hasPlaceholder(v)) continue;
      const r = checkEars(v);
      if (!r.ok) {
        err(
          "table.cell.ears",
          `節「${name}」の表の列「${column}」の値「${v}」が EARS の型に合いません（${r.reason}）`,
          row.line
        );
      }
    }
  }
  if (t.coverage) {
    const i = col(t.coverage.column);
    if (i < 0) {
      missingColumn(t.coverage.column);
      return findings;
    }
    const values = new Set(table.rows.map((r) => r.cells[i] ?? ""));
    for (const v of t.coverage.values) {
      if (!values.has(v)) {
        err(
          "table.coverage.missing",
          `節「${name}」の表の列「${t.coverage.column}」に「${v}」の行がありません`,
          table.line
        );
      }
    }
  }
  for (const r of t.rowValues ?? []) {
    const ki = col(r.key.column);
    const vi = col(r.column);
    if (ki < 0 || vi < 0) {
      missingColumn(ki < 0 ? r.key.column : r.column);
      continue;
    }
    for (const row of table.rows) {
      if (unquoteCell(row.cells[ki] ?? "") !== r.key.equals) continue;
      const v = row.cells[vi] ?? "";
      if (v === "") continue;
      const at = `節「${name}」の表の「${r.key.equals}」の行の列「${r.column}」`;
      const invalid = (message) => r.severity === "warning" ? findings.push({
        code: "table.cell.warning",
        severity: "warning",
        message,
        file,
        line: row.line
      }) : err("table.cell.invalid", message, row.line);
      if (r.oneOf && !r.oneOf.includes(v)) {
        invalid(`${at}の値「${v}」は ${r.oneOf.join(" / ")} のいずれでもありません`);
      }
      const banned = r.notStartsWith?.find((w) => v.startsWith(w));
      if (banned !== void 0) {
        invalid(`${at}を「${banned}」にできません`);
      }
      if (r.pattern !== void 0 && !new RegExp(r.pattern, "u").test(v)) {
        invalid(`${at}の値「${v}」が形式 ${r.pattern} に合いません`);
      }
      let plain = unquoteCell(v);
      if (r.extract !== void 0) {
        const part = new RegExp(r.extract, "u").exec(v)?.[1];
        if (part === void 0) {
          if (!hasPlaceholder(v))
            invalid(`${at}の値「${v}」に形式 ${r.extract} の部分がありません`);
          continue;
        }
        plain = unquoteCell(part.trim());
      }
      const exempt = (r.exempt ?? []).includes(plain);
      const refs = !exempt && !hasPlaceholder(plain);
      if (refs && r.inColumn) {
        const ref = r.inColumn;
        const d = docOf(doc, ref.file, ctx.root);
        const values = d ? columnIn(d, ref.section, ref.column) : void 0;
        if (values !== void 0 && !values.includes(plain)) {
          err(
            "table.cell.unknown",
            `${at}の値「${plain}」が、${ref.file ? `${ref.file} の` : ""}節「${ref.section}」の列「${ref.column}」にありません`,
            row.line
          );
        }
      }
      if (refs && r.dir !== void 0 && ctx.root !== void 0) {
        const dir = posix.normalize(r.dir.replaceAll("{value}", plain)).replace(/\/$/, "");
        if (!isDirectory(ctx.root, dir)) {
          err(
            "table.dir.missing",
            `${at}の値「${plain}」のディレクトリ ${dir}/ がありません`,
            row.line
          );
        }
      }
      if (refs && r.history && ctx.root !== void 0) {
        const want = previousCommit(ctx.root, r.history.file, r.history.input);
        if (want !== void 0 && plain !== want) {
          err(
            "table.cell.history",
            `${at}の値「${plain}」が、${r.history.file} の「更新履歴」の ${r.history.input} の最後の行の旧コミット（${want}）と違います`,
            row.line
          );
        }
      }
      const pinned = r.input === void 0 ? void 0 : ctx.inputCommits?.get(r.input);
      if (pinned !== void 0 && plain !== pinned) {
        err(
          "table.cell.input",
          `${at}の値「${v}」が、入力記録の「${r.input}」のコミット ${pinned} と違います`,
          row.line
        );
      }
      const same = r.sameAs && ctx.root !== void 0 && !exempt ? readCell(ctx.root, r.sameAs) : void 0;
      if (r.sameAs && same !== void 0 && !hasPlaceholder(same) && plain !== same) {
        err(
          "table.cell.mismatch",
          `${at}の値「${v}」が、${r.sameAs.file} の節「${r.sameAs.section}」の「${r.sameAs.key.equals}」の${r.sameAs.column}「${same}」と違います`,
          row.line
        );
      }
    }
  }
  for (const w of t.warnRows ?? []) {
    const ki = col(w.key.column);
    if (ki < 0) {
      missingColumn(w.key.column);
      continue;
    }
    for (const row of table.rows) {
      if (unquoteCell(row.cells[ki] ?? "") !== w.key.equals) continue;
      const shown2 = w.columns.map((c) => `${c}「${row.cells[col(c)] ?? ""}」`).join("、");
      findings.push({
        code: "table.row.warning",
        severity: "warning",
        message: `${w.message}（節「${name}」の表の「${w.key.equals}」の行）: ${shown2}`,
        file,
        line: row.line
      });
    }
  }
  if (t.rowsFrom && ctx.root !== void 0) {
    const ref = t.rowsFrom;
    const want = Number(readCell(ctx.root, ref));
    if (Number.isInteger(want) && want >= 1 && table.rows.length !== want) {
      err(
        "table.rows.count",
        `節「${name}」の表の行の数（${table.rows.length}）が、${ref.file} の「${ref.key.equals}」の${ref.column}（${want}）と違います`,
        table.line
      );
    }
  }
  for (const column of t.paths ?? []) {
    const i = col(column);
    if (i < 0) {
      missingColumn(column);
      continue;
    }
    if (ctx.root === void 0) continue;
    for (const row of table.rows) {
      const v = unquoteCell(row.cells[i] ?? "");
      if (v === "" || hasPlaceholder(v)) continue;
      if (!pathResolves(ctx.root, posix.normalize(v))) {
        err(
          "path.unresolved",
          `節「${name}」の表の列「${column}」のパス ${v} が存在しません`,
          row.line
        );
      }
    }
  }
  if (t.valuesFrom) {
    const { column, from } = t.valuesFrom;
    const i = col(column);
    if (i < 0) missingColumn(column);
    else if (ctx.root !== void 0) {
      const have = new Set(table.rows.map((r) => unquoteCell(r.cells[i] ?? "")));
      for (const v of new Set(readColumn(ctx.root, from) ?? [])) {
        if (v === "" || hasPlaceholder(v) || have.has(v)) continue;
        err(
          "table.coverage.missing",
          `節「${name}」の表の列「${column}」に「${v}」の行がありません（${from.file} の節「${from.section}」の列「${from.column}」）`,
          table.line
        );
      }
    }
  }
  if (t.lookup) {
    findings.push(...checkLookup(doc, file, name, table, t.lookup, ctx, t.gateOnly === true));
  }
  if (t.dirs) {
    const { column, parent } = t.dirs;
    const i = col(column);
    if (i < 0) missingColumn(column);
    else if (ctx.root !== void 0) {
      const root = ctx.root;
      const listed = /* @__PURE__ */ new Set();
      for (const row of table.rows) {
        const v = unquoteCell(row.cells[i] ?? "");
        if (v === "" || hasPlaceholder(v)) continue;
        const dir = posix.normalize(v).replace(/\/$/, "");
        listed.add(dir);
        if (!isDirectory(root, dir)) {
          err(
            "table.dir.missing",
            `節「${name}」の表の列「${column}」のディレクトリ ${v} がありません`,
            row.line
          );
        }
      }
      const also = t.dirs.alsoListedIn ?? [];
      for (const ref of also) {
        for (const v of readColumn(root, ref) ?? []) {
          if (v === "" || hasPlaceholder(v)) continue;
          listed.add(posix.normalize(v).replace(/\/$/, ""));
        }
      }
      const where = [
        `節「${name}」の表の列「${column}」`,
        ...also.map((r) => `${r.file} の節「${r.section}」の列「${r.column}」`)
      ].join("、");
      for (const d of t.dirs.unlisted === false ? [] : listDirectories(root, parent)) {
        if (listed.has(`${parent}/${d}`)) continue;
        err("table.dir.unlisted", `${parent}/${d}/ が、${where}にありません`, table.line);
      }
    }
  }
  findings.push(...checkRelations(doc, file, name, table, t, ctx));
  return findings;
}
function checkRelations(doc, file, name, table, t, ctx) {
  const findings = [];
  const err = (code, message, line) => findings.push({ code, severity: "error", message, file, line });
  const col = (column) => table.header.indexOf(column);
  const missingColumn = (column) => err("table.column.missing", `節「${name}」の表に列「${column}」がありません`, table.line);
  const value = (cells, i) => unquoteCell(cells[i] ?? "");
  const skip = (v) => v === "" || hasPlaceholder(v);
  if (t.inBlock) {
    const s = findSection(doc, t.inBlock.section);
    const blocks = s ? blocksIn(doc, s) : [];
    const text = blocks.map((b) => doc.lines.slice(b.line, b.endLine - 1).join("\n")).join("\n");
    for (const column of blocks.length > 0 ? t.inBlock.columns : []) {
      const i = col(column);
      if (i < 0) {
        missingColumn(column);
        continue;
      }
      for (const row of table.rows) {
        const v = value(row.cells, i);
        if (skip(v) || text.includes(v)) continue;
        err(
          "table.block.missing",
          `節「${name}」の表の列「${column}」の「${v}」が、節「${t.inBlock.section}」のコードブロックにありません`,
          row.line
        );
      }
    }
  }
  for (const m of t.memberOf ?? []) {
    const i = col(m.column);
    if (i < 0) {
      missingColumn(m.column);
      continue;
    }
    const lists = m.from.map((ref) => {
      const d = docOf(doc, ref.file, ctx.root);
      return d ? columnIn(d, ref.section, ref.column) : void 0;
    });
    if (lists.every((l) => l === void 0)) continue;
    const known = new Set(lists.flatMap((l) => l ?? []));
    const where = m.from.map((r) => `${r.file ? `${r.file} の` : ""}節「${r.section}」の列「${r.column}」`).join("か");
    for (const row of table.rows) {
      const v = value(row.cells, i);
      if (skip(v) || known.has(v)) continue;
      err(
        "table.cell.unknown",
        `節「${name}」の表の列「${m.column}」の「${v}」が、${where}にありません`,
        row.line
      );
    }
  }
  if (t.uniqueRows) {
    const idx = t.uniqueRows.map(col);
    const absent = t.uniqueRows.filter((_, k) => (idx[k] ?? -1) < 0);
    for (const c of absent) missingColumn(c);
    const seen = /* @__PURE__ */ new Set();
    for (const row of absent.length > 0 ? [] : table.rows) {
      const parts = idx.map((i) => value(row.cells, i));
      if (parts.some(skip)) continue;
      const key = parts.join("\0");
      if (!seen.has(key)) {
        seen.add(key);
        continue;
      }
      const shown2 = t.uniqueRows.map((c, k) => `${c}「${parts[k]}」`).join("、");
      err("table.row.duplicate", `節「${name}」の表で、${shown2}の行が重なっています`, row.line);
    }
  }
  if (t.expectedRows) {
    const [ca, cb] = t.expectedRows.columns;
    const ia = col(ca);
    const ib = col(cb);
    if (ia < 0 || ib < 0) missingColumn(ia < 0 ? ca : cb);
    else {
      const have = new Set(
        table.rows.map((r) => `${value(r.cells, ia)}\0${value(r.cells, ib)}`)
      );
      for (const f of t.expectedRows.from) {
        const other = tableWith(doc, f.section, f.by ? [f.column, f.by] : [f.column]);
        if (!other) continue;
        const ci = other.header.indexOf(f.column);
        const bi = f.by ? other.header.indexOf(f.by) : -1;
        for (const r of other.rows) {
          const target = value(r.cells, ci);
          const want = f.values[f.by ? value(r.cells, bi) : "*"];
          if (skip(target) || !want) continue;
          for (const w of want) {
            if (have.has(`${target}\0${w}`)) continue;
            err(
              "table.row.missing",
              `節「${name}」の表に、${ca}「${target}」・${cb}「${w}」の行がありません（節「${f.section}」の行）`,
              table.line
            );
          }
        }
      }
    }
  }
  for (const rr of t.refRows ?? []) {
    const ci = col(rr.column);
    if (ci < 0) {
      missingColumn(rr.column);
      continue;
    }
    const ids = ctx.ids;
    const d = docOf(doc, rr.file, ctx.root);
    const other = d ? tableWith(d, rr.section, [rr.key]) : void 0;
    if (!ids || !other) continue;
    const ki = other.header.indexOf(rr.key);
    const where = `${rr.file ? `${rr.file} の` : ""}節「${rr.section}」`;
    for (const row of table.rows) {
      for (const tk of ids.tokens(file, [row.cells[ci] ?? ""])) {
        if (tk.kind !== rr.idKind) continue;
        const hit = other.rows.find((r) => value(r.cells, ki) === tk.id);
        if (!hit) continue;
        for (const [mine, theirs] of Object.entries(rr.same)) {
          const mi = col(mine);
          const ti = other.header.indexOf(theirs);
          if (mi < 0) {
            missingColumn(mine);
            continue;
          }
          if (ti < 0) continue;
          const a = value(row.cells, mi);
          const b = value(hit.cells, ti);
          if (skip(a) || skip(b) || a === b) continue;
          err(
            "table.cell.mismatch",
            `節「${name}」の表の ${tk.id} の行の列「${mine}」の「${a}」が、${where}の ${tk.id} の列「${theirs}」の「${b}」と違います`,
            row.line
          );
        }
      }
    }
  }
  return findings;
}
function checkLookup(doc, file, name, table, l, ctx, gateOnly) {
  const findings = [];
  const err = (code, message, line) => findings.push({ code, severity: "error", message, file, line });
  const ci = table.header.indexOf(l.column);
  if (ci < 0) {
    err("table.column.missing", `節「${name}」の表に列「${l.column}」がありません`, table.line);
    return findings;
  }
  const target = findSection(doc, l.section);
  const other = target ? parseTables(doc, target).find((tb) => tb.header.includes(l.key)) : void 0;
  if (!other) return findings;
  const ki = other.header.indexOf(l.key);
  const after = l.after;
  const latest = after ? (columnIn(doc, after.section, after.of) ?? []).filter((v) => DATETIME.test(v)).sort().at(-1) : void 0;
  for (const row of table.rows) {
    const v = unquoteCell(row.cells[ci] ?? "");
    if (v === "" || hasPlaceholder(v) || (l.skip ?? []).includes(v)) continue;
    const hit = other.rows.find((r) => unquoteCell(r.cells[ki] ?? "") === v);
    if (!hit) {
      if (gateOnly) continue;
      err(
        "table.lookup.missing",
        `節「${name}」の表の列「${l.column}」の「${v}」が、節「${l.section}」の表の列「${l.key}」にありません`,
        row.line
      );
      continue;
    }
    if (after && latest !== void 0) {
      const ai = other.header.indexOf(after.column);
      const when = ai < 0 ? "" : unquoteCell(hit.cells[ai] ?? "");
      if (DATETIME.test(when) && when <= latest) {
        err(
          "table.cell.order",
          `節「${name}」の表の「${v}」の、節「${l.section}」の${after.column}「${when}」が、節「${after.section}」の${after.of}の最後（${latest}）より後ではありません`,
          row.line
        );
      }
    }
    for (const [column, input] of Object.entries(l.inputs ?? {})) {
      const oi = other.header.indexOf(column);
      const pinned = ctx.inputCommits?.get(input);
      if (oi < 0 || pinned === void 0) continue;
      const got = unquoteCell(hit.cells[oi] ?? "");
      if (got !== pinned) {
        err(
          "table.cell.input",
          `節「${name}」の表の「${v}」の行の、節「${l.section}」の列「${column}」の値「${got}」が、入力記録の「${input}」のコミット ${pinned} と違います`,
          row.line
        );
      }
    }
  }
  return findings;
}
function checkField(doc, file, f, ctx = DEFAULT_CONTEXT) {
  if (f.gateOnly && !ctx.gate) return [];
  const found = findFields(doc, f.key)[0];
  const finding = (code, message) => [
    { code, severity: "error", message, file, line: found?.line }
  ];
  if (!found || found.value === "") {
    return f.gateOnly ? [] : finding("field.missing", `「- ${f.key}: 値」がありません`);
  }
  const ok = (!f.oneOf || f.oneOf.includes(found.value)) && (!f.pattern || new RegExp(f.pattern).test(found.value));
  if (ok && f.inColumn && !hasPlaceholder(found.value)) {
    const { section, column } = f.inColumn;
    const s = findSection(doc, section);
    const table = s && parseTables(doc, s).find((t) => t.header.includes(column));
    const ci = table ? table.header.indexOf(column) : -1;
    const values = (table?.rows ?? []).map((r) => unquoteCell(r.cells[ci] ?? ""));
    if (!values.includes(found.value)) {
      return finding(
        "field.invalid",
        `「${f.key}」の値「${found.value}」が、節「${section}」の表の列「${column}」にありません`
      );
    }
  }
  const pinned = f.input === void 0 ? void 0 : ctx.inputCommits?.get(f.input);
  if (ok && pinned !== void 0 && unquoteCell(found.value) !== pinned) {
    return finding(
      "field.input",
      `「${f.key}」の値「${found.value}」が、入力記録の「${f.input}」のコミット ${pinned} と違います`
    );
  }
  if (ok) return [];
  if (f.gateOnly) {
    const need = f.oneOf ? f.oneOf.join(" / ") : `形式 ${f.pattern}`;
    return finding("field.gate", `「${f.key}」が「${found.value}」です（判定には ${need} が必要）`);
  }
  if (f.oneOf && !f.oneOf.includes(found.value)) {
    return finding(
      "field.invalid",
      `「${f.key}」の値「${found.value}」は ${f.oneOf.join(" / ")} のいずれでもありません`
    );
  }
  return finding(
    "field.invalid",
    `「${f.key}」の値「${found.value}」が形式 ${f.pattern} に合いません`
  );
}
function checkBlock(doc, file, b) {
  const parent = findSection(doc, b.section);
  if (!parent) return [];
  const targets = b.perSubsection ? childSections(doc, parent) : [parent];
  const want = `${b.language}${b.firstWord ? ` の ${b.firstWord}` : ""}`;
  return targets.filter(
    (s) => !blocksIn(doc, s).some(
      (bl) => bl.language.toLowerCase() === b.language.toLowerCase() && (b.firstWord === void 0 || bl.firstWord === b.firstWord)
    )
  ).map((s) => ({
    code: "block.missing",
    severity: "error",
    message: `節「${s.heading.text}」に ${want} のコードブロックがありません`,
    file,
    line: s.heading.line
  }));
}
function checkHeadings(doc, file, h) {
  const parent = findSection(doc, h.section);
  if (!parent) return [];
  const re = new RegExp(h.pattern, "u");
  if (childSections(doc, parent).some((s) => re.test(s.heading.text))) return [];
  return [
    {
      code: "section.heading.missing",
      severity: "error",
      message: `節「${h.section}」の下に、見出しが ${h.pattern} に合う節がありません`,
      file,
      line: parent.heading.line
    }
  ];
}
function checkCompanion(root, doc, file, c) {
  let paths = [c.path];
  if (c.column !== void 0) {
    const section = findSection(doc, c.section ?? "");
    const column = c.column;
    const table = section ? parseTables(doc, section).find((t) => t.header.includes(column)) : void 0;
    if (!table) return [];
    const ci = table.header.indexOf(column);
    paths = table.rows.map((r) => unquoteCell(r.cells[ci] ?? "")).filter((v) => v !== "" && !hasPlaceholder(v)).map((v) => c.path.replaceAll("{id}", v));
  }
  return [...new Set(paths)].filter((p) => !exists(root, posix.normalize(p))).map((p) => ({
    code: "file.companion.missing",
    severity: "error",
    message: `${p} がありません`,
    file
  }));
}
var looksLikePath = (p) => p !== "" && !/\s/.test(p) && !/^[a-z][a-z0-9+.-]*:/i.test(p) && (p.includes("/") || /\.(md|feature|json|ya?ml)$/.test(p));
function sourcePaths(doc, file, sectionName) {
  const section = findSection(doc, sectionName);
  if (!section) return [];
  const out = [];
  for (let line = section.startLine; line <= section.endLine; line++) {
    const text = doc.lines[line - 1] ?? "";
    for (const m of text.matchAll(/`([^`]+)`/g)) {
      const p = (m[1] ?? "").replace(/[#@].*$/, "");
      if (looksLikePath(p)) out.push({ path: posix.normalize(p), line });
    }
    for (const m of text.matchAll(/\]\(([^)\s]+)\)/g)) {
      const p = (m[1] ?? "").replace(/#.*$/, "");
      if (looksLikePath(p)) {
        out.push({ path: posix.normalize(posix.join(posix.dirname(file), p)), line });
      }
    }
  }
  return out;
}
function isInputName(rest, names) {
  return names.some(
    (n) => rest.startsWith(n) && (rest.length === n.length || /^[\s、，,:：（(`]/.test(rest.slice(n.length)))
  );
}
function sourceInputs(doc, sectionName) {
  const section = findSection(doc, sectionName);
  if (!section) return [];
  const out = [];
  for (let line = section.startLine; line <= section.endLine; line++) {
    const text = doc.lines[line - 1] ?? "";
    let at = text.indexOf(INPUT_SOURCE);
    while (at >= 0) {
      const rest = text.slice(at + INPUT_SOURCE.length).trim();
      out.push({ rest, name: rest.split(/[、，,:：（(`]/)[0]?.trim() ?? "", line });
      at = text.indexOf(INPUT_SOURCE, at + INPUT_SOURCE.length);
    }
  }
  return out;
}
function finalize(result) {
  if (result.status !== "skip") {
    result.status = result.findings.some((f) => f.severity === "error") ? "fail" : "pass";
  }
  return result;
}
function startsWithAny(doc, section, words) {
  const first = firstContentLine(doc, section)?.replace(/^[-*]\s+/, "");
  return first !== void 0 && words.some((w) => first.startsWith(w));
}
function checkFile(root, file, rule, ctx) {
  const findings = [];
  const doc = parseMarkdown(readText(root, file));
  const err = (code, message, line) => findings.push({ code, severity: "error", message, file, line });
  for (const p of findMarkdownPlaceholders(doc)) {
    err("placeholder.remaining", `記入欄 ${p.text} が残っています`, p.line);
  }
  for (const t of findToolCallTags(doc)) {
    err(
      "toolcall.remaining",
      `ツール呼び出しの記法のタグだけの行 ${t.text} が残っています（コードブロックの外）`,
      t.line
    );
  }
  for (const name of rule.sections ?? []) {
    const s = findSection(doc, name);
    if (!s) err("section.missing", `必須の節「${name}」がありません`);
    else if (!sectionHasContent(doc, s))
      err("section.empty", `節「${name}」が空です`, s.heading.line);
  }
  const skipped = /* @__PURE__ */ new Set();
  const nt = rule.noneTogether;
  const lead = nt ? findSection(doc, nt.section) : void 0;
  if (nt && lead && startsWithAny(doc, lead, nt.none)) {
    for (const name of nt.sections) {
      skipped.add(name);
      const s = findSection(doc, name);
      if (s && !startsWithAny(doc, s, nt.none)) {
        err(
          "table.none.required",
          `節「${nt.section}」が「${nt.none.join("」か「")}」で始まるため、節「${name}」の本文も「${nt.none.join("」か「")}」で始めます`,
          s.heading.line
        );
      }
    }
  }
  for (const t of rule.tables ?? []) {
    if (!skipped.has(t.section)) findings.push(...checkTable(doc, file, t, ctx));
  }
  for (const f of rule.fields ?? []) findings.push(...checkField(doc, file, f, ctx));
  for (const b of rule.blocks ?? []) findings.push(...checkBlock(doc, file, b));
  for (const h of rule.headings ?? []) findings.push(...checkHeadings(doc, file, h));
  for (const c of rule.companions ?? []) findings.push(...checkCompanion(root, doc, file, c));
  if (rule.sourceSection) {
    for (const p of sourcePaths(doc, file, rule.sourceSection)) {
      if (!pathResolves(root, p.path)) {
        err("path.unresolved", `参照元のパス ${p.path} が存在しません`, p.line);
      }
    }
    const names = ctx.inputNames;
    if (names !== void 0) {
      for (const s of sourceInputs(doc, rule.sourceSection)) {
        if (!isInputName(s.rest, names)) {
          err(
            "source.input.unknown",
            `参照元の${INPUT_SOURCE}${s.name}が入力記録の「入力」にありません`,
            s.line
          );
        }
      }
    }
  }
  return findings;
}
function checkArtifact(root, rule, idPrefix = "artifact", ctx = DEFAULT_CONTEXT) {
  const target = rule.files ?? rule.path ?? "";
  const result = {
    id: `${idPrefix}:${rule.id}`,
    title: `${rule.subitem} ${rule.title}`,
    subitem: rule.subitem,
    target,
    status: "pass",
    findings: []
  };
  if (rule.gateOnly && !ctx.gate) {
    result.status = "skip";
    result.reason = "判定でだけ行う検査";
    return result;
  }
  const { required, reason } = isRequired(root, rule);
  const files = rule.files ? globFiles(root, [rule.files]) : exists(root, target) ? [target] : [];
  if (files.length === 0) {
    if (required) {
      result.findings.push({
        code: "file.missing",
        severity: "error",
        message: rule.files ? `${rule.title}（${rule.files}）に一致するファイルがありません` : `${rule.title}（${target}）がありません`,
        file: rule.files ? void 0 : target
      });
    } else {
      result.status = "skip";
      result.reason = reason ?? "任意の成果物で、ファイルが無い";
    }
    return finalize(result);
  }
  for (const file of files) {
    result.findings.push(...checkFile(root, file, rule, ctx));
    if (!rule.files || !ctx.ids) continue;
    const id = stemOf(file);
    if (ctx.ids.classify(id) === null) {
      result.findings.push({
        code: "artifact.filename",
        severity: "error",
        message: `ファイル名 ${id} が ID の形式ではありません`,
        file
      });
    } else if (ctx.isDefined && !ctx.isDefined(id)) {
      result.findings.push({
        code: "artifact.filename",
        severity: "error",
        message: `ファイル名の ID ${id} が定義されていません`,
        file
      });
    }
  }
  return finalize(result);
}

// gate-checker/src/types.ts
var ConfigError = class extends Error {
  name = "ConfigError";
};

// gate-checker/src/pr-body.ts
function parseJson(text, option, file) {
  try {
    return JSON.parse(text);
  } catch (e) {
    throw new ConfigError(`${option} のファイルを JSON として読めません: ${file}: ${String(e)}`);
  }
}
function parseIssueJson(text, file) {
  const d = parseJson(text, "--issue", file);
  if (!d || !Number.isInteger(d.number) || typeof d.body !== "string") {
    throw new ConfigError(
      `--issue のファイルに number（整数）と body（文字列）が必要です（gh issue view <番号> --json number,title,body の出力）: ${file}`
    );
  }
  const issue = { number: d.number, title: d.title, body: d.body };
  if (d.comments === void 0) return issue;
  if (!Array.isArray(d.comments)) {
    throw new ConfigError(
      `--issue のファイルの comments が配列ではありません（gh issue view <番号> --json number,title,body,comments の出力）: ${file}`
    );
  }
  issue.comments = d.comments.flatMap((c) => {
    const x = c;
    if (!x || typeof x.body !== "string") return [];
    return [
      {
        body: x.body,
        authorAssociation: typeof x.authorAssociation === "string" ? x.authorAssociation : void 0
      }
    ];
  });
  return issue;
}
function parseRequestIssuesJson(text, file) {
  const d = parseJson(text, "--request-issues", file);
  const valid = (x) => {
    const r = x;
    return !!r && Number.isInteger(r.number) && typeof r.title === "string" && typeof r.state === "string" && typeof r.url === "string";
  };
  if (!Array.isArray(d) || !d.every(valid)) {
    throw new ConfigError(
      `--request-issues のファイルは、要素が number（整数）、title、state、url（文字列）を持つ配列にしてください（gh issue view <番号> --json number,title,state,url の出力の配列）: ${file}`
    );
  }
  return d.map((r) => ({ number: r.number, title: r.title, state: r.state, url: r.url }));
}
function bodyLines(text) {
  const doc = parseMarkdown(text);
  return doc.lines.map((t, i) => ({ text: t, line: i + 1 })).filter((_, i) => !doc.inFence[i]);
}
var REFS = /^\s*Refs\s*[:：](.*)$/;
var CLOSES = /^\s*Closes\s+#(\d+)\b/i;
function refsOf(text) {
  const pieces = [];
  let lines = 0;
  for (const l of bodyLines(text)) {
    const m = REFS.exec(l.text);
    if (!m) continue;
    lines++;
    for (const p of (m[1] ?? "").split(/[\s,、，]+/))
      if (p !== "") pieces.push({ id: p, line: l.line });
  }
  return { pieces, lines };
}
var TRUSTED_AUTHORS = /* @__PURE__ */ new Set(["OWNER", "MEMBER", "COLLABORATOR"]);
var INTAKE_COMMENT = /^\s*\S*依頼の取り込み\s*[:：]\s*(#\d+.*)$/;
var NEXT_NUMBER = /^[\s,、，]*#(\d+)/;
var INTAKE_LINE = /^\s*依頼の取り込み\s*[:：]\s*(\S+)\s+(\S+)/;
function intakeNumbers(comments) {
  const found = /* @__PURE__ */ new Set();
  for (const c of comments) {
    if (!TRUSTED_AUTHORS.has(c.authorAssociation ?? "")) continue;
    for (const l of bodyLines(c.body)) {
      const m = INTAKE_COMMENT.exec(l.text);
      if (!m) continue;
      let rest = m[1] ?? "";
      let n = NEXT_NUMBER.exec(rest);
      while (n) {
        found.add(Number(n[1]));
        rest = rest.slice(n[0].length);
        n = NEXT_NUMBER.exec(rest);
      }
    }
  }
  return [...found];
}
function titleId(title, ids) {
  const m = /^\s*([^\s:：]+)\s*[:：]/.exec(title);
  return m?.[1] !== void 0 && ids.classify(m[1]) !== null ? m[1] : null;
}
var sameUrl = (a, b) => a.replace(/\/+$/, "") === b.replace(/\/+$/, "");
function intakeFindings(body, comments, requests, ids, err) {
  const findings = [];
  const lines = bodyLines(body).flatMap((l) => {
    const m = INTAKE_LINE.exec(l.text);
    return m ? [{ id: m[1] ?? "", url: m[2] ?? "", line: l.line }] : [];
  });
  for (const n of intakeNumbers(comments)) {
    const r = requests.find((x) => x.number === n);
    if (r === void 0) {
      findings.push(
        err(
          "pr.intake.unknown",
          `取り込みの行が指す依頼の Issue #${n} の番号、題、状態、URL が渡されていません（--request-issues）`
        )
      );
      continue;
    }
    if (r.state.toUpperCase() !== "OPEN") continue;
    const id = titleId(r.title, ids);
    const matched = lines.filter((l) => sameUrl(l.url, r.url));
    if (matched.length === 0) {
      findings.push(
        err(
          "pr.intake.missing",
          `取り込む依頼の Issue #${r.number} の「依頼の取り込み: ${id ?? "<題の ID>"} ${r.url}」の行がありません`
        )
      );
    } else if (id === null || !matched.some((l) => l.id === id)) {
      for (const l of matched) {
        findings.push(
          err(
            "pr.intake.id",
            id === null ? `依頼の Issue #${r.number} の題が「<ID>:」で始まらないため、依頼の取り込みの行の ${l.id} と照らせません` : `依頼の取り込みの ${l.id} が、依頼の Issue #${r.number} の題の ID ${id} と違います`,
            l.line
          )
        );
      }
    }
  }
  return findings;
}
function checkPrBody(body, issue, ids, isResolved, loadProblems, file, requests = []) {
  const check2 = (id, title, findings) => finalize({ id, title, target: file, status: "pass", findings });
  const err = (code, message, line) => ({
    code,
    severity: "error",
    message,
    file,
    line
  });
  const pr = refsOf(body);
  const refsFindings = [];
  const valid = [];
  if (pr.lines === 0) refsFindings.push(err("pr.refs.missing", "本文に Refs: の行がありません"));
  else if (pr.pieces.length === 0)
    refsFindings.push(err("pr.refs.missing", "Refs: に ID がありません"));
  for (const p of pr.pieces) {
    if (ids.classify(p.id) === null) {
      refsFindings.push(
        err("pr.refs.format", `Refs: の ${p.id} が ID の形式ではありません`, p.line)
      );
    } else valid.push(p);
  }
  const resolveFindings = [
    ...loadProblems.map((f) => ({ ...f, severity: "warning" }))
  ];
  for (const p of valid) {
    if (!isResolved(p.id)) {
      resolveFindings.push(
        err("pr.refs.unresolved", `Refs: の ID ${p.id} が定義されていません`, p.line)
      );
    }
  }
  const have = new Set(valid.map((p) => p.id));
  const inherit = [];
  const issueRefs = refsOf(issue.body).pieces.filter((p) => ids.classify(p.id) !== null);
  for (const id of new Set(issueRefs.map((p) => p.id))) {
    if (!have.has(id)) {
      inherit.push(
        err(
          "pr.refs.inherit",
          `Issue #${issue.number} の Refs: の ${id} が PR の Refs: にありません`
        )
      );
    }
  }
  const closes = [];
  const closing = bodyLines(body).flatMap((l) => {
    const m = CLOSES.exec(l.text);
    return m ? [{ number: Number(m[1]), line: l.line }] : [];
  });
  if (closing.length === 0) {
    closes.push(err("pr.closes.missing", `本文に Closes #${issue.number} の行がありません`));
  }
  for (const c of closing) {
    if (c.number !== issue.number) {
      closes.push(
        err(
          "pr.closes.mismatch",
          `Closes #${c.number} が Issue #${issue.number} と違います`,
          c.line
        )
      );
    }
  }
  const checks = [
    check2("pr:refs", "PR 本文の Refs:", refsFindings),
    check2("pr:resolve", "Refs: の ID の解決", resolveFindings),
    check2("pr:inherit", "Issue の Refs: の継承", inherit),
    check2("pr:closes", "Closes #<番号>", closes)
  ];
  if (issue.comments !== void 0) {
    checks.push(
      check2(
        "pr:intake",
        "依頼の取り込みの行",
        intakeFindings(body, issue.comments, requests, ids, err)
      )
    );
  }
  return checks;
}

// gate-checker/src/pr-check.ts
import { existsSync as existsSync3, readdirSync as readdirSync2 } from "node:fs";
import { join as join4 } from "node:path";

// gate-checker/src/git.ts
import { spawnSync } from "node:child_process";
var GIT_BASE_ENV = "CCSDD_INPUTS_BASE_URL";
function runGit(cwd, args, options = {}) {
  const r = spawnSync("git", ["-C", cwd, ...args], {
    input: options.input,
    maxBuffer: 1024 * 1024 * 512,
    timeout: options.timeoutMs ?? 12e4,
    env: { ...process.env, GIT_TERMINAL_PROMPT: "0", GCM_INTERACTIVE: "never" },
    windowsHide: true
  });
  return {
    ok: r.status === 0,
    stdout: r.stdout ?? Buffer.alloc(0),
    stderr: (r.stderr ?? Buffer.alloc(0)).toString("utf8").trim()
  };
}
function git(cwd, args) {
  const r = runGit(cwd, args);
  return r.ok ? r.stdout.toString("utf8").trim() : null;
}
var gitTop = (root) => git(root, ["rev-parse", "--show-toplevel"]);
var hasCommit = (top, commit) => runGit(top, ["cat-file", "-e", `${commit}^{commit}`]).ok;
function repoUrl(repo) {
  const base = process.env[GIT_BASE_ENV] || "https://github.com/";
  return `${base.endsWith("/") ? base : `${base}/`}${repo}.git`;
}
function fetch(top, repo, ref) {
  const r = runGit(top, ["fetch", "--quiet", "--no-tags", repoUrl(repo), ref]);
  if (!r.ok) return { error: lastLine(r.stderr) || "git fetch が失敗した" };
  const commit = git(top, ["rev-parse", "FETCH_HEAD"]);
  return commit ? { commit } : { error: "FETCH_HEAD を読めない" };
}
function ensureCommit(top, repo, commit) {
  if (hasCommit(top, commit)) return void 0;
  const r = fetch(top, repo, commit);
  if (r.error !== void 0) return r.error;
  return hasCommit(top, commit) ? void 0 : "取得後もコミットが見つからない";
}
var fetchMain = (top, repo) => fetch(top, repo, "refs/heads/main");
function listTree(top, commit, path) {
  const r = runGit(top, ["ls-tree", "-r", "-z", "--full-tree", commit, "--", path]);
  if (!r.ok) return null;
  const entries = [];
  for (const rec of r.stdout.toString("utf8").split("\0")) {
    const m = /^(\d+) (\w+) [0-9a-f]+\t(.*)$/s.exec(rec);
    if (m?.[1] && m[2] && m[3] !== void 0) entries.push({ mode: m[1], type: m[2], path: m[3] });
  }
  return entries;
}
function readBlobs(top, commit, paths) {
  const out = /* @__PURE__ */ new Map();
  const names = paths.filter((p) => !/[\r\n]/.test(p));
  if (names.length === 0) return out;
  const r = runGit(top, ["cat-file", "--batch"], {
    input: names.map((p) => `${commit}:${p}
`).join("")
  });
  if (!r.ok) return out;
  const buf = r.stdout;
  let pos = 0;
  for (const name of names) {
    const nl = buf.indexOf(10, pos);
    if (nl < 0) break;
    const header = buf.subarray(pos, nl).toString("utf8");
    pos = nl + 1;
    const m = /^[0-9a-f]+ (\w+) (\d+)$/.exec(header);
    if (!m) continue;
    const size = Number(m[2]);
    if (m[1] === "blob") out.set(name, buf.subarray(pos, pos + size));
    pos += size + 1;
  }
  return out;
}
function changedCommits(top, from, to, paths) {
  const pathspecs = paths.map((p) => `:(top)${p}`);
  const r = runGit(top, ["log", "--format=%h %s", `${from}..${to}`, "--", ...pathspecs]);
  if (!r.ok) return null;
  return r.stdout.toString("utf8").split("\n").map((l) => l.trim()).filter((l) => l !== "");
}
var lastLine = (s) => s.split("\n").filter((l) => l.trim() !== "").pop() ?? "";

// gate-checker/src/report.ts
var LABEL = { pass: "合格", fail: "不合格", skip: "対象外" };
function formatText(result, written) {
  const lines = [];
  const what = result.mode === "pr-body" ? "、実装の PR の本文" : result.subitem ? `、小項目 ${result.subitem}` : "";
  lines.push(`gate-check: 段階 ${result.stage}（${result.gate} ${result.title}）${what}`);
  lines.push(
    `commit: ${result.commit ?? "（git 管理外）"}${result.dirty ? "（未コミットの変更あり）" : ""}`
  );
  for (const c of result.checks) {
    const target = c.target ? ` ${c.target}` : "";
    lines.push(`[${LABEL[c.status]}] ${c.title}${target}${c.reason ? `（${c.reason}）` : ""}`);
    for (const f of c.findings) {
      const where = f.file ? ` ${f.file}${f.line ? `:${f.line}` : ""}` : "";
      lines.push(`  - ${f.severity} ${f.code}${where} ${f.message}`);
    }
  }
  const s = result.summary;
  lines.push(
    `結果: ${result.passed ? "合格" : "不合格"}（検査 ${s.checks}、不合格 ${s.failed}、対象外 ${s.skipped}、エラー ${s.errors}、警告 ${s.warnings}）`
  );
  if (result.passed && !result.artifactsPassed && result.decision) {
    lines.push(`判定が「${result.decision}」のため、成果物の不合格は合否に含めない`);
  }
  if (written) lines.push(`書き出し: ${written}`);
  return lines.join("\n");
}

// gate-checker/src/run.ts
import { existsSync as existsSync2, mkdirSync as mkdirSync2, mkdtempSync, readFileSync as readFileSync2, rmSync as rmSync2, writeFileSync as writeFileSync2 } from "node:fs";
import { tmpdir } from "node:os";
import { dirname as dirname2, join as join3 } from "node:path";

// gate-checker/src/countermeasures.ts
var import_yaml = __toESM(require_dist(), 1);
import { posix as posix2 } from "node:path";
function rowsOf(root, file, section, columns, optional = []) {
  if (!exists(root, file)) return void 0;
  const table = tableWith(parseMarkdown(readText(root, file)), section, columns);
  if (!table) return void 0;
  const read = [...columns, ...optional.filter((c) => table.header.includes(c))];
  return table.rows.map((r) => ({
    cells: new Map(read.map((c) => [c, unquoteCell(r.cells[table.header.indexOf(c)] ?? "")])),
    line: r.line
  }));
}
var get = (row, column) => row.cells.get(column) ?? "";
var isPlaceholder = (v) => /\{\{[^{}]*\}\}/.test(v);
var asDir = (v) => posix2.normalize(v).replace(/\/$/, "");
function choices(root, rule) {
  const o = rule.options;
  const d = rule.decisions;
  const fc = rule.finding?.column;
  const options = rowsOf(root, o.file, o.section, [o.threat, o.option, o.place], fc ? [fc] : []);
  const decisions = rowsOf(root, d.file, d.section, [d.threat, d.decision, d.option]);
  if (!options || !decisions) return void 0;
  return decisions.filter((r) => get(r, d.decision) === rule.decisions.chosen).map((r) => {
    const threat = get(r, d.threat);
    const option = get(r, d.option);
    const hit = options.find((x) => get(x, o.threat) === threat && get(x, o.option) === option);
    return {
      threat,
      option,
      place: hit ? get(hit, o.place) : void 0,
      finding: hit && fc ? hit.cells.get(fc) : void 0,
      line: r.line
    };
  });
}
function checkFinding(root, rule, f) {
  const findings = [];
  const o = rule.options;
  const result = {
    id: "countermeasures:finding",
    title: `${f.subitem} 案の指摘がスキャンの指摘と合う`,
    subitem: f.subitem,
    target: o.file,
    status: "pass",
    findings
  };
  const options = rowsOf(root, o.file, o.section, [o.threat, o.option], [f.column]);
  const scanned = scanThreats(root, f.scan);
  if (!options || scanned === void 0) return finalize(result);
  for (const row of options) {
    const value = row.cells.get(f.column);
    const threat = get(row, o.threat);
    if (value === void 0 || threat === "" || isPlaceholder(value)) continue;
    const want = scanned.has(threat) ? f.found : [f.other];
    if (![...f.found, f.other].includes(value) || want.includes(value)) continue;
    findings.push({
      code: "countermeasure.finding",
      severity: "error",
      message: `節「${o.section}」の ${threat} の${o.option}「${get(row, o.option)}」の${f.column}「${value}」は、${threat} が ${f.scan.file} の節「${f.scan.section}」の${f.scan.column}に${scanned.has(threat) ? "あるため" : "無いため"} ${want.join(" か ")} にします`,
      file: o.file,
      line: row.line
    });
  }
  return finalize(result);
}
function scanThreats(root, scan) {
  if (!exists(root, scan.file)) return void 0;
  const doc = parseMarkdown(readText(root, scan.file));
  if (!findSection(doc, scan.section)) return void 0;
  return new Set(columnIn(doc, scan.section, scan.column) ?? []);
}
function checkChoice(root, rule) {
  const findings = [];
  const d = rule.decisions;
  for (const c of choices(root, rule) ?? []) {
    if (c.threat === "" || c.option === "" || isPlaceholder(c.option)) continue;
    const at = `${d.section}の ${c.threat} の${d.option}「${c.option}」`;
    if (c.place === void 0) {
      findings.push({
        code: "choice.missing",
        severity: "error",
        message: `${at}が、${rule.options.file} の節「${rule.options.section}」の ${c.threat} の${rule.options.option}にありません`,
        file: d.file,
        line: c.line
      });
    } else if (rule.choice.unselectable.includes(c.place)) {
      findings.push({
        code: "choice.unselectable",
        severity: "error",
        message: `${at}は${rule.options.place}が「${c.place}」のため、${d.decision}「${d.chosen}」で選べません（追加しないなら別の判断にする）`,
        file: d.file,
        line: c.line
      });
    } else if (c.finding !== void 0 && rule.finding !== void 0 && (rule.choice.unselectableFindings ?? []).includes(c.finding)) {
      findings.push({
        code: "choice.finding",
        severity: "error",
        message: `${at}は${rule.finding.column}が「${c.finding}」のため、${d.decision}「${d.chosen}」で選べません（指摘が残る案は、受容か見送りにする）`,
        file: d.file,
        line: c.line
      });
    }
  }
  return finalize({
    id: "countermeasures:choice",
    title: `${rule.choice.subitem} 選んだ案が対策一覧にある`,
    subitem: rule.choice.subitem,
    target: d.file,
    status: "pass",
    findings
  });
}
function checkReport(root, rule, r) {
  const findings = [];
  const linkColumns = Object.keys(r.links);
  const rows = rowsOf(root, r.file, r.section, [r.threat, r.decision, ...linkColumns]);
  const placeOf = new Map((choices(root, rule) ?? []).map((c) => [c.threat, c.place]));
  for (const row of rows ?? []) {
    if (get(row, r.decision) !== rule.decisions.chosen) continue;
    const threat = get(row, r.threat);
    const place = placeOf.get(threat);
    if (place === void 0 || r.exempt.includes(place)) continue;
    for (const [column, pattern] of Object.entries(r.links)) {
      const v = get(row, column);
      if (isPlaceholder(v) || new RegExp(pattern, "u").test(v)) continue;
      findings.push({
        code: "choice.link",
        severity: "error",
        message: `節「${r.section}」の ${threat} の行の列「${column}」の値「${v}」が形式 ${pattern} に合いません（置き場が「${place}」の対策）`,
        file: r.file,
        line: row.line
      });
    }
  }
  return finalize({
    id: "countermeasures:report",
    title: `${r.subitem} 対策の Issue と PR`,
    subitem: r.subitem,
    target: r.file,
    status: "pass",
    findings
  });
}
function checkModules(root, rule, m) {
  const findings = [];
  const places = [
    ...(choices(root, rule) ?? []).flatMap(
      (c) => c.place === void 0 ? [] : [{ value: c.place, from: rule.decisions.file }]
    ),
    ...m.places.flatMap(
      (ref) => (readColumn(root, ref) ?? []).map((value) => ({ value, from: ref.file }))
    )
  ].filter((p) => p.value !== "" && !isPlaceholder(p.value));
  const listed = /* @__PURE__ */ new Set();
  for (const p of places) {
    const dir = asDir(p.value);
    const parent = m.dirs.find(
      (d) => dir.startsWith(`${d}/`) && !dir.slice(d.length + 1).includes("/")
    );
    if (parent === void 0) continue;
    listed.add(dir);
    if (!isDirectory(root, dir)) {
      findings.push({
        code: "module.missing",
        severity: "error",
        message: `置き場 ${dir}/（${p.from}）がリポジトリにありません`,
        file: p.from
      });
    }
  }
  for (const d of listDirectories(root, m.unlisted)) {
    if (listed.has(`${m.unlisted}/${d}`)) continue;
    findings.push({
      code: "module.unlisted",
      severity: "error",
      message: `${m.unlisted}/${d}/ が、選んだ案の置き場にも ${m.places.map((r) => `${r.file} の節「${r.section}」の列「${r.column}」`).join("、")}にもありません`
    });
  }
  if (m.resource) {
    const { in: ref, type } = m.resource;
    const re = new RegExp(`resource\\s+"${type}"`);
    for (const value of new Set(readColumn(root, ref) ?? [])) {
      if (value === "" || isPlaceholder(value)) continue;
      const path = asDir(value);
      const files = isDirectory(root, path) ? globFiles(root, [`${path}/**/*.tf`]) : exists(root, path) ? [path] : [];
      if (files.some((f) => re.test(readText(root, f)))) continue;
      findings.push({
        code: "module.resource",
        severity: "error",
        message: `${ref.file} の節「${ref.section}」の${ref.column} ${value} に ${type} のリソースがありません${files.length === 0 ? "（ファイルかディレクトリがありません）" : ""}`,
        file: ref.file
      });
    }
  }
  return finalize({
    id: "countermeasures:modules",
    title: `${m.subitem} 対策のモジュール`,
    subitem: m.subitem,
    target: m.unlisted,
    status: "pass",
    findings
  });
}
function checkCountermeasures(root, rule, gate) {
  const out = [checkChoice(root, rule)];
  if (rule.finding) out.unshift(checkFinding(root, rule, rule.finding));
  if (rule.report) out.push(checkReport(root, rule, rule.report));
  if (rule.modules && gate) out.push(checkModules(root, rule, rule.modules));
  return out;
}
var IGNORE_KINDS = ["misconfigurations", "vulnerabilities"];
var dateText = (v) => typeof v === "string" ? v : v instanceof Date ? v.toISOString().slice(0, 10) : void 0;
function checkIgnoreFile(root, rule, classifier) {
  const findings = [];
  const err = (code, message) => findings.push({ code, severity: "error", message, file: rule.path });
  const result = {
    id: `ignore:${rule.id}`,
    title: `${rule.subitem} ${rule.title}`,
    subitem: rule.subitem,
    target: rule.path,
    status: "pass",
    findings
  };
  if (!exists(root, rule.path)) {
    result.status = "skip";
    result.reason = "除外のファイルが無い";
    return result;
  }
  let data;
  const doc = (0, import_yaml.parseDocument)(readText(root, rule.path));
  try {
    if (doc.errors.length > 0) throw doc.errors[0];
    data = doc.toJS();
  } catch (e) {
    err("ignore.format", `YAML として読めません: ${e instanceof Error ? e.message : String(e)}`);
    return finalize(result);
  }
  if (data !== null && (typeof data !== "object" || Array.isArray(data))) {
    err("ignore.format", "トップレベルが、指摘の種類をキーにした対応ではありません");
    return finalize(result);
  }
  const d = rule.decision;
  const decisions = rowsOf(root, d.file, d.section, [d.key, d.column]);
  const expiry = readCell(root, rule.expiry);
  for (const [kind, entries] of Object.entries(data ?? {})) {
    if (!IGNORE_KINDS.includes(kind)) {
      err(
        "ignore.format",
        `指摘の種類「${kind}」は ${IGNORE_KINDS.join(" / ")} のどれでもありません`
      );
      continue;
    }
    if (!Array.isArray(entries)) {
      err("ignore.format", `${kind} が指摘の並びではありません`);
      continue;
    }
    entries.forEach((entry, n) => {
      const at = `${kind} の ${n + 1} 番目の指摘`;
      const e = entry ?? {};
      if (typeof e.id !== "string" || e.id === "") err("ignore.format", `${at}に id がありません`);
      const statement = typeof e.statement === "string" ? e.statement : "";
      const first = classifier.tokens(rule.path, [statement])[0];
      const id = first && first.kind === rule.idKind && statement.startsWith(first.id) ? first.id : void 0;
      if (id === void 0) {
        err(
          "ignore.statement",
          `${at}（${String(e.id ?? "")}）の statement が ${rule.idKind} の ID で始まっていません`
        );
      } else if (decisions) {
        const row = decisions.find((r) => get(r, d.key) === id);
        const value = row ? get(row, d.column) : void 0;
        if (value === void 0 || !d.allowed.includes(value)) {
          err(
            "ignore.decision",
            `${at}（${String(e.id ?? "")}）の ${id} の、${d.file} の${d.column}が「${value ?? "（行なし）"}」です（${d.allowed.join(" か ")} が必要）`
          );
        }
      }
      const expiredNode = doc.getIn([kind, n, "expired_at"], true);
      if ((0, import_yaml.isScalar)(expiredNode) && expiredNode.type !== import_yaml.Scalar.PLAIN) {
        err(
          "ignore.format",
          `${at}（${String(e.id ?? "")}）の expired_at が引用符で囲まれています（引用符なしの YYYY-MM-DD で書く）`
        );
      }
      const expired = dateText(e.expired_at);
      if (expiry !== void 0 && !isPlaceholder(expiry) && expired !== expiry) {
        err(
          "ignore.expiry",
          `${at}（${String(e.id ?? "")}）の expired_at「${expired ?? ""}」が、${rule.expiry.file} の「${rule.expiry.key.equals}」の${rule.expiry.column}「${expiry}」と違います`
        );
      }
    });
  }
  return finalize(result);
}

// gate-checker/src/json.ts
import { posix as posix3 } from "node:path";
function errorLine(text, message) {
  const line = /line (\d+)/.exec(message);
  if (line?.[1]) return Number(line[1]);
  const pos = /position (\d+)/.exec(message);
  if (pos?.[1]) return text.slice(0, Number(pos[1])).split("\n").length;
  return void 0;
}
function checkJson(root, rule, inputNames) {
  const findings = [];
  const result = {
    id: `json:${rule.id}`,
    title: `${rule.subitem} ${rule.title}`,
    subitem: rule.subitem,
    target: rule.files,
    status: "pass",
    findings
  };
  const files = globFiles(root, [rule.files]);
  const min = rule.minFiles ?? 1;
  if (files.length < min) {
    findings.push({
      code: "json.files.min",
      severity: "error",
      message: `${rule.files} に一致するファイルが ${min} 件以上必要です（${files.length} 件）`
    });
  }
  for (const file of files) {
    const err = (code, message, line) => findings.push({ code, severity: "error", message, file, line });
    const text = readText(root, file).replace(/\r\n?/g, "\n");
    for (const p of findPlaceholders(text.split("\n"))) {
      err("placeholder.remaining", `記入欄 ${p.text} が残っています`, p.line);
    }
    let data;
    try {
      data = JSON.parse(text);
    } catch (e) {
      const message = e.message;
      err("json.syntax", `JSON の構文エラー: ${message}`, errorLine(text, message));
      continue;
    }
    if (typeof data !== "object" || data === null || Array.isArray(data)) {
      err("json.type", "JSON の最上位がオブジェクトではありません");
      continue;
    }
    const obj = data;
    const id = stemOf(file);
    if (rule.nameKey !== void 0 && obj[rule.nameKey] !== id) {
      err(
        "json.name",
        `「${rule.nameKey}」の値 ${JSON.stringify(obj[rule.nameKey] ?? null)} がファイル名 ${id} と一致しません`
      );
    }
    for (const key of rule.pathKeys ?? []) {
      const value = obj[key];
      const values = typeof value === "string" ? [value] : value;
      if (!Array.isArray(values) || values.length === 0) {
        err("json.key.missing", `「${key}」に文字列か文字列の配列が必要です`);
        continue;
      }
      for (const v of values) {
        if (typeof v !== "string") {
          err("json.path.invalid", `「${key}」の値 ${JSON.stringify(v)} が文字列ではありません`);
        } else if (v.startsWith(INPUT_SOURCE)) {
          const rest = v.slice(INPUT_SOURCE.length).trim();
          if (inputNames !== void 0 && !isInputName(rest, inputNames)) {
            err("source.input.unknown", `「${key}」の ${v} が入力記録の「入力」にありません`);
          }
        } else if (!pathResolves(root, posix3.normalize(v))) {
          err("path.unresolved", `「${key}」のパス ${v} が存在しません`);
        }
      }
    }
    for (const m of rule.keysMatch ?? []) {
      const value = obj[m.key];
      if (!isPlainObject(value)) {
        err("json.key.missing", `「${m.key}」にオブジェクトが必要です`);
        continue;
      }
      const target = m.file.replaceAll("{id}", id);
      const column = readColumn2(root, target, m.section, m.column);
      if (typeof column === "string") {
        err("json.keys.source", `「${m.key}」を照合する ${column}`);
        continue;
      }
      const expected = new Set(column);
      const actual = new Set(Object.keys(value));
      for (const v of expected) {
        if (!actual.has(v)) {
          err(
            "json.keys.mismatch",
            `「${m.key}」に、${target} の「${m.column}」の「${v}」がありません`
          );
        }
      }
      for (const v of actual) {
        if (!expected.has(v)) {
          err(
            "json.keys.mismatch",
            `「${m.key}」の「${v}」は、${target} の「${m.column}」にありません`
          );
        }
      }
    }
    for (const m of rule.valuesMatch ?? []) {
      const value = obj[m.key];
      if (!isPlainObject(value)) continue;
      const target = m.file.replaceAll("{id}", id);
      const column = readColumn2(root, target, m.section, m.column);
      if (typeof column === "string") {
        err("json.values.source", `「${m.key}」の値を照合する ${column}`);
        continue;
      }
      const shape = valueShape(column);
      const where = `${target} の「${m.column}」`;
      for (const [name, v] of Object.entries(value)) {
        const at = `「${m.key}」の「${name}」`;
        if (!isPlainObject(v)) {
          err(
            "json.values.type",
            `${at}の値がオブジェクトではありません（${where}の名前をキーにする）`
          );
          continue;
        }
        for (const message of compareKeys(Object.keys(v), shape.keys, at, where)) {
          err("json.values.mismatch", message);
        }
        for (const [list, items2] of shape.rows) {
          const rows = v[list];
          if (rows === void 0) continue;
          if (!Array.isArray(rows)) {
            err(
              "json.values.type",
              `${at}の「${list}」が配列ではありません（${where}の ${list}[]）`
            );
            continue;
          }
          rows.forEach((row, i) => {
            const rowAt = `${at}の「${list}」の ${i + 1} 行目`;
            if (!isPlainObject(row)) {
              err("json.values.type", `${rowAt}がオブジェクトではありません`);
              return;
            }
            for (const message of compareKeys(Object.keys(row), items2, rowAt, where)) {
              err("json.values.mismatch", message);
            }
          });
        }
      }
    }
  }
  return finalize(result);
}
var isPlainObject = (v) => typeof v === "object" && v !== null && !Array.isArray(v);
function readColumn2(root, file, section, column) {
  if (!exists(root, file)) return `${file} がありません`;
  const doc = parseMarkdown(readText(root, file));
  const s = findSection(doc, section);
  const table = s && parseTables(doc, s).find((t) => t.header.includes(column));
  if (!table) return `${file} の節「${section}」に列「${column}」の表がありません`;
  const ci = table.header.indexOf(column);
  return table.rows.map((r) => unquoteCell(r.cells[ci] ?? "")).filter((v) => v !== "");
}
function valueShape(names) {
  const keys = /* @__PURE__ */ new Set();
  const rows = /* @__PURE__ */ new Map();
  for (const n of names) {
    const m = /^([^[\].]+)\[\](?:\.([^[\].]+))?/.exec(n);
    if (!m?.[1]) {
      keys.add(n);
      continue;
    }
    keys.add(m[1]);
    if (m[2]) rows.set(m[1], [.../* @__PURE__ */ new Set([...rows.get(m[1]) ?? [], m[2]])]);
  }
  return { keys: [...keys], rows };
}
function compareKeys(actual, expected, at, where) {
  const a = new Set(actual);
  const e = new Set(expected);
  return [
    ...[...e].filter((k) => !a.has(k)).map((k) => `${at}に、${where}の「${k}」がありません`),
    ...[...a].filter((k) => !e.has(k)).map((k) => `${at}の「${k}」は、${where}にありません`)
  ];
}

// gate-checker/src/dtcg.ts
var UNIT = [0, 1, true];
var PERCENT = [0, 100, true];
var HUE = [0, 360, false];
var COLOR_SPACES = {
  srgb: [UNIT, UNIT, UNIT],
  "srgb-linear": [UNIT, UNIT, UNIT],
  hsl: [HUE, PERCENT, PERCENT],
  hwb: [HUE, PERCENT, PERCENT],
  lab: [PERCENT, void 0, void 0],
  lch: [PERCENT, [0, Number.POSITIVE_INFINITY, false], HUE],
  oklab: [UNIT, void 0, void 0],
  oklch: [UNIT, [0, Number.POSITIVE_INFINITY, false], HUE],
  "display-p3": [UNIT, UNIT, UNIT],
  "a98-rgb": [UNIT, UNIT, UNIT],
  "prophoto-rgb": [UNIT, UNIT, UNIT],
  rec2020: [UNIT, UNIT, UNIT],
  "xyz-d65": [UNIT, UNIT, UNIT],
  "xyz-d50": [UNIT, UNIT, UNIT]
};
var CONTRAST_COLOR_SPACES = ["srgb", "srgb-linear", "hsl", "hwb"];
var FONT_WEIGHTS = [
  "thin",
  "hairline",
  "extra-light",
  "ultra-light",
  "light",
  "normal",
  "regular",
  "book",
  "medium",
  "semi-bold",
  "demi-bold",
  "bold",
  "extra-bold",
  "ultra-bold",
  "black",
  "heavy",
  "extra-black",
  "ultra-black"
];
var STROKE_STYLES = ["solid", "dashed", "dotted", "double", "groove", "ridge", "outset", "inset"];
var GROUP_KEYS = ["$type", "$description", "$extensions", "$deprecated", "$schema"];
var TOKEN_KEYS = ["$value", "$type", "$description", "$extensions", "$deprecated"];
var ALIAS = /^\{([^{}]+)\}$/;
var isObject = (v) => typeof v === "object" && v !== null && !Array.isArray(v);
var isToken = (v) => isObject(v) && "$value" in v;
var hasPlaceholder2 = (v) => JSON.stringify(v).includes("{{");
function collectTokens(doc) {
  const tokens = /* @__PURE__ */ new Map();
  const problems = [];
  const walk = (group, keys, groupType) => {
    const where = keys.length === 0 ? "最上位" : `グループ ${keys.join(".")}`;
    let type = groupType;
    if ("$type" in group) {
      if (typeof group.$type !== "string") problems.push(`${where}の $type が文字列ではありません`);
      else type = group.$type;
    }
    for (const [key, value] of Object.entries(group)) {
      if (key === "$extends") {
        problems.push(`${where}の $extends には対応していません（トークンを直接書く）`);
        continue;
      }
      if (key.startsWith("$") && key !== "$root") {
        if (!GROUP_KEYS.includes(key) || key === "$schema" && keys.length > 0) {
          problems.push(`${where}に予約されていないプロパティ ${key} があります`);
        }
        continue;
      }
      if (/[{}.]/.test(key)) {
        problems.push(`${where}の名前「${key}」に { } . のどれかがあります`);
        continue;
      }
      const path = [...keys, key];
      if (!isObject(value)) {
        problems.push(
          `${path.join(".")} がトークン（$value を持つオブジェクト）でもグループでもありません`
        );
        continue;
      }
      if (isToken(value)) {
        tokens.set(path.join("."), {
          path: path.join("."),
          keys: path,
          raw: value,
          groupType: type
        });
        for (const k of Object.keys(value)) {
          if (!TOKEN_KEYS.includes(k)) {
            problems.push(
              `トークン ${path.join(".")} に予約されていないプロパティ ${k} があります`
            );
          }
        }
      } else if (key === "$root") {
        problems.push(`${path.join(".")} に $value がありません`);
      } else {
        walk(value, path, type);
      }
    }
  };
  walk(doc, [], void 0);
  return { tokens, problems };
}
var TokenResolver = class {
  memo = /* @__PURE__ */ new Map();
  doc;
  tokens;
  constructor(doc, tokens) {
    this.doc = doc;
    this.tokens = tokens;
  }
  resolve(path, stack = []) {
    const done = this.memo.get(path);
    if (done) return done;
    if (stack.includes(path)) {
      return { error: `参照が循環しています（${[...stack, path].join(" → ")}）` };
    }
    const node = this.tokens.get(path);
    if (!node) return { error: `参照先のトークン ${path} がありません` };
    const next = [...stack, path];
    const raw = node.raw.$value;
    let result;
    const target = this.wholeReference(raw);
    const explicit = typeof node.raw.$type === "string" ? node.raw.$type : void 0;
    if (target !== void 0) {
      const r = target.error ? { error: target.error } : this.resolve(target.path ?? "", next);
      result = r.error ? { error: r.error } : { value: r.value, type: explicit ?? r.type ?? node.groupType };
    } else {
      const deep = this.deep(raw, next);
      result = deep.error ? { error: deep.error } : { value: deep.value, type: explicit ?? node.groupType };
    }
    if (!result.error && result.type === void 0) {
      result = { error: "型（$type）がありません（トークンか親のグループに書く）" };
    }
    if (stack.length === 0) this.memo.set(path, result);
    return result;
  }
  /** 値の全体がトークンを指す参照なら、そのトークンのパス */
  wholeReference(raw) {
    if (typeof raw === "string") {
      const m = ALIAS.exec(raw);
      return m ? { path: m[1] } : void 0;
    }
    if (isObject(raw) && typeof raw.$ref === "string" && Object.keys(raw).length === 1) {
      const p = this.pointer(raw.$ref);
      if (p.error) return { error: p.error };
      if (p.token !== void 0 && p.rest.length === 0) return { path: p.token };
    }
    return void 0;
  }
  /** JSON Pointer（#/a/b）をたどる。トークンに着いたら、そのパスと残りのキー */
  pointer(ref) {
    if (!ref.startsWith("#/")) {
      return {
        rest: [],
        error: `$ref「${ref}」は同じファイルの JSON Pointer（#/…）ではありません`
      };
    }
    const keys = ref.slice(2).split("/").map((k) => k.replaceAll("~1", "/").replaceAll("~0", "~"));
    let node = this.doc;
    for (let i = 0; i < keys.length; i++) {
      if (isToken(node)) {
        return { token: keys.slice(0, i).join("."), rest: keys.slice(i) };
      }
      const k = keys[i] ?? "";
      if (Array.isArray(node) && /^\d+$/.test(k) && Number(k) < node.length)
        node = node[Number(k)] ?? null;
      else if (isObject(node) && k in node) node = node[k] ?? null;
      else return { rest: [], error: `$ref「${ref}」の指す場所がありません` };
    }
    if (isToken(node)) return { token: keys.join("."), rest: [] };
    return { rest: [], node };
  }
  /** 値の中の参照を解決した値 */
  deep(raw, stack) {
    if (typeof raw === "string") {
      const m = ALIAS.exec(raw);
      if (!m) return { value: raw };
      const r = this.resolve(m[1] ?? "", stack);
      return r.error ? { error: r.error } : { value: r.value };
    }
    if (Array.isArray(raw)) {
      const out = [];
      for (const item of raw) {
        const r = this.deep(item, stack);
        if (r.error) return r;
        out.push(r.value ?? null);
      }
      return { value: out };
    }
    if (isObject(raw)) {
      if (typeof raw.$ref === "string" && Object.keys(raw).length === 1) {
        const p = this.pointer(raw.$ref);
        if (p.error) return { error: p.error };
        if (p.token === void 0) return this.deep(p.node ?? null, stack);
        const r = this.resolve(p.token, stack);
        if (r.error) return { error: r.error };
        if (p.rest.length === 0) return { value: r.value };
        if (p.rest[0] !== "$value") {
          return { error: `$ref「${raw.$ref}」はトークンの $value の外を指しています` };
        }
        let v = r.value ?? null;
        for (const k of p.rest.slice(1)) {
          if (Array.isArray(v) && /^\d+$/.test(k)) v = v[Number(k)] ?? null;
          else if (isObject(v) && k in v) v = v[k] ?? null;
          else return { error: `$ref「${raw.$ref}」の指す場所がありません` };
        }
        return { value: v };
      }
      const out = {};
      for (const [k, item] of Object.entries(raw)) {
        const r = this.deep(item, stack);
        if (r.error) return r;
        out[k] = r.value ?? null;
      }
      return { value: out };
    }
    return { value: raw };
  }
};
var isNumber = (v) => typeof v === "number" && Number.isFinite(v);
function checkRange(v, r) {
  if (!r) return true;
  const [min, max, inclusive] = r;
  return v >= min && (inclusive ? v <= max : v < max);
}
function valueProblem(type, v) {
  switch (type) {
    case "color": {
      if (!isObject(v)) return "色の値が colorSpace と components を持つオブジェクトではありません";
      const space = v.colorSpace;
      if (typeof space !== "string" || !(space in COLOR_SPACES)) {
        return `色空間（colorSpace）「${String(space)}」は Color Module 2025.10 の色空間ではありません`;
      }
      const ranges = COLOR_SPACES[space] ?? [];
      const c = v.components;
      if (!Array.isArray(c) || c.length !== 3)
        return "components が 3 つの成分の配列ではありません";
      for (let i = 0; i < 3; i++) {
        const x = c[i];
        if (x === "none") continue;
        if (!isNumber(x) || !checkRange(x, ranges[i])) {
          return `components の ${i + 1} つ目の値 ${JSON.stringify(x)} が色空間 ${space} の範囲外です`;
        }
      }
      if ("alpha" in v && (!isNumber(v.alpha) || v.alpha < 0 || v.alpha > 1)) {
        return `alpha ${JSON.stringify(v.alpha)} が 0〜1 の数ではありません`;
      }
      if ("hex" in v && (typeof v.hex !== "string" || !/^#[0-9a-fA-F]{6}$/.test(v.hex))) {
        return `hex ${JSON.stringify(v.hex)} が 6 桁の # 形式ではありません`;
      }
      return void 0;
    }
    case "dimension":
      return isObject(v) && isNumber(v.value) && (v.unit === "px" || v.unit === "rem") ? void 0 : "寸法の値が value（数）と unit（px / rem）を持つオブジェクトではありません";
    case "duration":
      return isObject(v) && isNumber(v.value) && (v.unit === "ms" || v.unit === "s") ? void 0 : "時間の値が value（数）と unit（ms / s）を持つオブジェクトではありません";
    case "fontFamily":
      return typeof v === "string" && v.trim() !== "" || Array.isArray(v) && v.length > 0 && v.every((x) => typeof x === "string" && x.trim() !== "") ? void 0 : "書体の値が、書体の名前か、名前の配列ではありません";
    case "fontWeight":
      return isNumber(v) && v >= 1 && v <= 1e3 || typeof v === "string" && FONT_WEIGHTS.includes(v) ? void 0 : "文字の太さの値が 1〜1000 の数か、決まった語ではありません";
    case "cubicBezier":
      return Array.isArray(v) && v.length === 4 && v.every(isNumber) && checkRange(v[0], UNIT) && checkRange(v[2], UNIT) ? void 0 : "cubicBezier の値が 4 つの数の配列（1 つ目と 3 つ目は 0〜1）ではありません";
    case "number":
      return isNumber(v) ? void 0 : "数の値が数ではありません";
    case "strokeStyle":
      return typeof v === "string" && STROKE_STYLES.includes(v) || isObject(v) ? void 0 : "線の形の値が決まった語かオブジェクトではありません";
    case "border":
    case "transition":
    case "typography":
      return isObject(v) ? void 0 : `${type} の値がオブジェクトではありません`;
    case "shadow":
      return isObject(v) || Array.isArray(v) && v.every(isObject) ? void 0 : "影の値がオブジェクトかオブジェクトの配列ではありません";
    case "gradient":
      return Array.isArray(v) ? void 0 : "グラデーションの値が配列ではありません";
    default:
      return `型「${type}」は Format Module 2025.10 の型ではありません`;
  }
}
var srgbToLinear = (c) => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
function hslToSrgb(h, s, l) {
  const sat = s / 100;
  const light = l / 100;
  const a = sat * Math.min(light, 1 - light);
  const f = (n) => {
    const k = (n + h / 30) % 12;
    return light - a * Math.max(-1, Math.min(k - 3, 9 - k, 1));
  };
  return [f(0), f(8), f(4)];
}
function relativeLuminance(v) {
  if (!isObject(v) || !Array.isArray(v.components)) return "色の値ではありません";
  const space = String(v.colorSpace);
  if (isNumber(v.alpha) && v.alpha < 1) {
    return "alpha が 1 未満の色は、重なる色で見え方が変わるため比を計算できません（alpha を書かない）";
  }
  const [a = 0, b = 0, c = 0] = v.components.map((x) => isNumber(x) ? x : 0);
  let linear;
  switch (space) {
    case "srgb":
      linear = [a, b, c].map(srgbToLinear);
      break;
    case "srgb-linear":
      linear = [a, b, c];
      break;
    case "hsl":
      linear = hslToSrgb(a, b, c).map(srgbToLinear);
      break;
    case "hwb": {
      const w = b / 100;
      const k = c / 100;
      const rgb = w + k >= 1 ? [w / (w + k), w / (w + k), w / (w + k)] : hslToSrgb(a, 100, 50).map((x) => x * (1 - w - k) + w);
      linear = rgb.map(srgbToLinear);
      break;
    }
    default:
      return `色空間 ${space} の比の計算に対応していません（${CONTRAST_COLOR_SPACES.join("、")} のどれかで書く）`;
  }
  const [r = 0, g = 0, bl = 0] = linear;
  return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
}
var contrastRatio = (l1, l2) => (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
function checkTokenFile(root, file, required, contrast) {
  const findings = [];
  const err = (code, message, line) => findings.push({ code, severity: "error", message, file, line });
  const text = readText(root, file).replace(/\r\n?/g, "\n");
  for (const p of findPlaceholders(text.split("\n"))) {
    err("placeholder.remaining", `記入欄 ${p.text} が残っています`, p.line);
  }
  let data;
  try {
    data = JSON.parse(text);
  } catch (e) {
    const message = e.message;
    err("json.syntax", `JSON の構文エラー: ${message}`, errorLine(text, message));
    return findings;
  }
  if (!isObject(data)) {
    err("json.type", "JSON の最上位がオブジェクトではありません");
    return findings;
  }
  const { tokens, problems } = collectTokens(data);
  for (const p of problems) err("tokens.structure", p);
  const resolver = new TokenResolver(data, tokens);
  const values = /* @__PURE__ */ new Map();
  for (const [path, node] of tokens) {
    if (hasPlaceholder2(node.raw.$value)) continue;
    const r = resolver.resolve(path);
    if (r.error) {
      err(r.error.startsWith("型") ? "tokens.type" : "tokens.reference", `${path}: ${r.error}`);
      continue;
    }
    const problem = valueProblem(r.type ?? "", r.value ?? null);
    if (problem) {
      err(problem.startsWith("型") ? "tokens.type" : "tokens.value", `${path}: ${problem}`);
      continue;
    }
    values.set(path, r);
  }
  for (const n of required) {
    const node = tokens.get(n.name);
    if (!node) {
      err("tokens.required.missing", `必須の名前 ${n.name}（型 ${n.type}）のトークンがありません`);
      continue;
    }
    const type = values.get(n.name)?.type;
    if (type !== void 0 && type !== n.type) {
      err("tokens.required.type", `${n.name} の型が ${type} です（テンプレートの型は ${n.type}）`);
    }
  }
  for (const pair of contrast) {
    const fg = values.get(pair.foreground);
    const bg = values.get(pair.background);
    if (fg?.type !== "color" || bg?.type !== "color") continue;
    const lf = relativeLuminance(fg.value ?? null);
    const lb = relativeLuminance(bg.value ?? null);
    const unsupported = [
      [pair.foreground, lf],
      [pair.background, lb]
    ].filter(([, l]) => typeof l === "string");
    for (const [name, reason] of unsupported) {
      err("tokens.color.unsupported", `${name}: ${reason}`);
    }
    if (typeof lf !== "number" || typeof lb !== "number") continue;
    const ratio = contrastRatio(lf, lb);
    if (ratio < pair.min) {
      err(
        "tokens.contrast",
        `${pair.foreground} と ${pair.background} のコントラスト比 ${Math.floor(ratio * 100) / 100}:1 が基準 ${pair.min}:1 未満です`
      );
    }
  }
  return findings;
}
function listedPaths(root, ref) {
  if (!ref || !exists(root, ref.file)) return [];
  const doc = parseMarkdown(readText(root, ref.file));
  const section = findSection(doc, ref.section);
  const table = section && parseTables(doc, section).find((t) => t.header.includes(ref.column));
  if (!table) return [];
  const i = table.header.indexOf(ref.column);
  return table.rows.map((r) => unquoteCell(r.cells[i] ?? "")).filter((v) => v !== "" && !v.includes("{{"));
}
var DTCG_EXT = ".dtcg.json";
function checkTokens(root, rule) {
  const findings = [];
  const result = {
    id: `tokens:${rule.id}`,
    title: `${rule.subitem} ${rule.title}`,
    subitem: rule.subitem,
    target: rule.files.join(", "),
    status: "pass",
    findings
  };
  const files = [];
  for (const f of rule.files) {
    if (exists(root, f)) files.push(f);
    else {
      findings.push({
        code: "file.missing",
        severity: "error",
        message: `${rule.title}（${f}）がありません`,
        file: f
      });
    }
  }
  for (const f of listedPaths(root, rule.listedIn)) {
    if (!files.includes(f) && exists(root, f)) files.push(f);
  }
  const contrast = rule.contrast ?? [];
  const dark = rule.dark;
  const darkNeeded = dark !== void 0 && readCell(root, dark.when) === dark.when.equals;
  const darkRequired = (dark?.required ?? []).map((name) => ({
    name,
    type: rule.required.find((r) => r.name === name)?.type ?? "color"
  }));
  for (const file of files) {
    if (!file.endsWith(DTCG_EXT)) {
      findings.push({
        code: "tokens.filename",
        severity: "error",
        message: `${file} の名前が ${DTCG_EXT} で終わりません`,
        file
      });
      continue;
    }
    findings.push(...checkTokenFile(root, file, rule.required, contrast));
    if (!dark || !darkNeeded) continue;
    const darkFile = `${file.slice(0, -DTCG_EXT.length)}${dark.suffix}`;
    if (!exists(root, darkFile)) {
      findings.push({
        code: "file.missing",
        severity: "error",
        message: `ダークモードのファイル ${darkFile} がありません（${dark.when.file} の「${dark.when.key.equals}」が「${dark.when.equals}」）`,
        file: darkFile
      });
      continue;
    }
    findings.push(...checkTokenFile(root, darkFile, darkRequired, contrast));
  }
  return finalize(result);
}

// gate-checker/src/generated.ts
var HEAD_LINES = 20;
var SOURCE_LINE = /生成元:\s*(\S+)\s+(\S+)\s+(\S+)/u;
function readGeneratedSource(text) {
  const lines = text.split(/\r?\n/).slice(0, HEAD_LINES);
  for (const [i, l] of lines.entries()) {
    const m = SOURCE_LINE.exec(l);
    if (m) return { repo: m[1] ?? "", commit: m[2] ?? "", path: m[3] ?? "", line: i + 1 };
  }
  return null;
}
function checkGenerated(root, rule, pinned, gate) {
  const result = {
    id: `generated:${rule.id}`,
    title: `${rule.subitem} ${rule.title}`,
    subitem: rule.subitem,
    target: rule.path,
    status: "pass",
    findings: []
  };
  if (rule.gateOnly && !gate) {
    result.status = "skip";
    result.reason = "判定でだけ行う検査";
    return result;
  }
  if (pinned === void 0) {
    result.status = "skip";
    result.reason = `入力記録に「${rule.input}」の行が無い`;
    return result;
  }
  const err = (code, message, line) => result.findings.push({ code, severity: "error", message, file: rule.path, line });
  if (!exists(root, rule.path)) {
    err("generated.missing", `${rule.title}（${rule.path}）がありません`);
    return finalize(result);
  }
  const source = readGeneratedSource(readText(root, rule.path));
  if (source === null) {
    err(
      "generated.source.missing",
      `${rule.path} の先頭に「生成元: <リポジトリ> <コミット> <パス>」の行がありません`
    );
    return finalize(result);
  }
  const want = `${pinned.repo} ${pinned.commit} ${pinned.path}`;
  const got = `${source.repo} ${source.commit} ${source.path}`;
  if (got !== want) {
    err(
      "generated.source.mismatch",
      `${rule.path} の生成元「${got}」が、入力記録の「${rule.input}」の行「${want}」と違います。生成物を作り直す`,
      source.line
    );
  }
  return finalize(result);
}

// gate-checker/src/gherkin.ts
import { basename as basename2 } from "node:path";

// node_modules/@cucumber/gherkin/dist/AstNode.js
var AstNode = class {
  ruleType;
  // biome-ignore lint/suspicious/noExplicitAny: keys and values are heterogeneous AST entries
  subItems = /* @__PURE__ */ new Map();
  constructor(ruleType) {
    this.ruleType = ruleType;
  }
  // biome-ignore lint/suspicious/noExplicitAny: keys and values are heterogeneous AST entries
  add(type, obj) {
    let items2 = this.subItems.get(type);
    if (items2 === void 0) {
      items2 = [];
      this.subItems.set(type, items2);
    }
    items2.push(obj);
  }
  getSingle(ruleType) {
    return (this.subItems.get(ruleType) || [])[0];
  }
  getItems(ruleType) {
    return this.subItems.get(ruleType) || [];
  }
  getToken(tokenType) {
    return (this.subItems.get(tokenType) || [])[0];
  }
  getTokens(tokenType) {
    return this.subItems.get(tokenType) || [];
  }
};

// node_modules/@cucumber/gherkin/dist/Errors.js
var GherkinException = class extends Error {
  errors;
  location;
  constructor(message) {
    super(message);
    const actualProto = new.target.prototype;
    if (Object.setPrototypeOf) {
      Object.setPrototypeOf(this, actualProto);
    } else {
      this.__proto__ = actualProto;
    }
  }
  static _create(message, location) {
    const column = location != null ? location.column || 0 : -1;
    const line = location != null ? location.line || 0 : -1;
    const m = `(${line}:${column}): ${message}`;
    const err = new this(m);
    err.location = location;
    return err;
  }
};
var ParserException = class _ParserException extends GherkinException {
  static create(message, line, column) {
    const err = new _ParserException(`(${line}:${column}): ${message}`);
    err.location = { line, column };
    return err;
  }
};
var CompositeParserException = class _CompositeParserException extends GherkinException {
  static create(errors) {
    const message = `Parser errors:
${errors.map((e) => e.message).join("\n")}`;
    const err = new _CompositeParserException(message);
    err.errors = errors;
    return err;
  }
};
var AstBuilderException = class _AstBuilderException extends GherkinException {
  static create(message, location) {
    return _AstBuilderException._create(message, location);
  }
};
var NoSuchLanguageException = class _NoSuchLanguageException extends GherkinException {
  static create(language, location) {
    const message = `Language not supported: ${language}`;
    return _NoSuchLanguageException._create(message, location);
  }
};

// node_modules/@cucumber/gherkin/dist/TokenExceptions.js
var UnexpectedTokenException = class _UnexpectedTokenException extends GherkinException {
  static create(token, expectedTokenTypes) {
    const message = `expected: ${expectedTokenTypes.join(", ")}, got '${token.getTokenValue().trim()}'`;
    const location = tokenLocation(token);
    return _UnexpectedTokenException._create(message, location);
  }
};
var UnexpectedEOFException = class _UnexpectedEOFException extends GherkinException {
  static create(token, expectedTokenTypes) {
    const message = `unexpected end of file, expected: ${expectedTokenTypes.join(", ")}`;
    const location = tokenLocation(token);
    return _UnexpectedEOFException._create(message, location);
  }
};
function tokenLocation(token) {
  return token.location?.line && token.line && token.line.indent !== void 0 ? {
    line: token.location.line,
    column: token.line.indent + 1
  } : token.location;
}

// node_modules/@cucumber/gherkin/dist/TokenScanner.js
var TokenScanner = class {
  makeToken;
  lineNumber = 0;
  lines;
  constructor(source, makeToken) {
    this.makeToken = makeToken;
    this.lines = source.split(/\r?\n/);
    if (this.lines.length > 0 && this.lines[this.lines.length - 1].trim() === "") {
      this.lines.pop();
    }
  }
  read() {
    const line = this.lines[this.lineNumber++];
    const location = {
      line: this.lineNumber
    };
    return this.makeToken(line, location);
  }
};

// node_modules/@cucumber/gherkin/dist/countSymbols.js
var regexAstralSymbols = /[\uD800-\uDBFF][\uDC00-\uDFFF]/g;
function countSymbols(s) {
  return s.replace(regexAstralSymbols, "_").length;
}

// node_modules/@cucumber/gherkin/dist/GherkinLine.js
var GherkinLine = class {
  lineText;
  lineNumber;
  trimmedLineText;
  isEmpty;
  indent;
  column;
  text;
  constructor(lineText, lineNumber) {
    this.lineText = lineText;
    this.lineNumber = lineNumber;
    this.trimmedLineText = lineText.replace(/^\s+/g, "");
    this.isEmpty = this.trimmedLineText.length === 0;
    this.indent = countSymbols(lineText) - countSymbols(this.trimmedLineText);
  }
  startsWith(prefix) {
    return this.trimmedLineText.indexOf(prefix) === 0;
  }
  startsWithTitleKeyword(keyword) {
    return this.startsWith(`${keyword}:`);
  }
  match(regexp) {
    return this.trimmedLineText.match(regexp);
  }
  getLineText(indentToRemove) {
    if (indentToRemove < 0 || indentToRemove > this.indent) {
      return this.trimmedLineText;
    } else {
      return this.lineText.substring(indentToRemove);
    }
  }
  getRestTrimmed(length) {
    return this.trimmedLineText.substring(length).trim();
  }
  getTableCells() {
    const cells = [];
    let col = 0;
    let startCol = col + 1;
    let cell = "";
    let firstCell = true;
    while (col < this.trimmedLineText.length) {
      let chr = this.trimmedLineText[col];
      col++;
      if (chr === "|") {
        if (firstCell) {
          firstCell = false;
        } else {
          const trimmedLeft = cell.replace(/^[ \t\v\f\r\u0085\u00A0]*/g, "");
          const trimmed = trimmedLeft.replace(/[ \t\v\f\r\u0085\u00A0]*$/g, "");
          const cellIndent = cell.length - trimmedLeft.length;
          const span = {
            column: this.indent + startCol + cellIndent,
            text: trimmed
          };
          cells.push(span);
        }
        cell = "";
        startCol = col + 1;
      } else if (chr === "\\") {
        chr = this.trimmedLineText[col];
        col += 1;
        if (chr === "n") {
          cell += "\n";
        } else {
          if (chr !== "|" && chr !== "\\") {
            cell += "\\";
          }
          cell += chr;
        }
      } else {
        cell += chr;
      }
    }
    return cells;
  }
};

// node_modules/@cucumber/gherkin/dist/Parser.js
var Token = class {
  line;
  location;
  isEof;
  matchedText;
  matchedType;
  matchedItems;
  matchedKeyword;
  matchedIndent;
  matchedGherkinDialect;
  matchedKeywordType;
  constructor(line, location) {
    this.line = line;
    this.location = location;
    this.isEof = !line;
  }
  getTokenValue() {
    return this.isEof ? "EOF" : this.line.getLineText(-1);
  }
};
var TokenType;
(function(TokenType2) {
  TokenType2[TokenType2["None"] = 0] = "None";
  TokenType2[TokenType2["EOF"] = 1] = "EOF";
  TokenType2[TokenType2["Empty"] = 2] = "Empty";
  TokenType2[TokenType2["Comment"] = 3] = "Comment";
  TokenType2[TokenType2["TagLine"] = 4] = "TagLine";
  TokenType2[TokenType2["FeatureLine"] = 5] = "FeatureLine";
  TokenType2[TokenType2["RuleLine"] = 6] = "RuleLine";
  TokenType2[TokenType2["BackgroundLine"] = 7] = "BackgroundLine";
  TokenType2[TokenType2["ScenarioLine"] = 8] = "ScenarioLine";
  TokenType2[TokenType2["ExamplesLine"] = 9] = "ExamplesLine";
  TokenType2[TokenType2["StepLine"] = 10] = "StepLine";
  TokenType2[TokenType2["DocStringSeparator"] = 11] = "DocStringSeparator";
  TokenType2[TokenType2["TableRow"] = 12] = "TableRow";
  TokenType2[TokenType2["Language"] = 13] = "Language";
  TokenType2[TokenType2["Other"] = 14] = "Other";
})(TokenType || (TokenType = {}));
var RuleType;
(function(RuleType2) {
  RuleType2[RuleType2["None"] = 0] = "None";
  RuleType2[RuleType2["_EOF"] = 1] = "_EOF";
  RuleType2[RuleType2["_Empty"] = 2] = "_Empty";
  RuleType2[RuleType2["_Comment"] = 3] = "_Comment";
  RuleType2[RuleType2["_TagLine"] = 4] = "_TagLine";
  RuleType2[RuleType2["_FeatureLine"] = 5] = "_FeatureLine";
  RuleType2[RuleType2["_RuleLine"] = 6] = "_RuleLine";
  RuleType2[RuleType2["_BackgroundLine"] = 7] = "_BackgroundLine";
  RuleType2[RuleType2["_ScenarioLine"] = 8] = "_ScenarioLine";
  RuleType2[RuleType2["_ExamplesLine"] = 9] = "_ExamplesLine";
  RuleType2[RuleType2["_StepLine"] = 10] = "_StepLine";
  RuleType2[RuleType2["_DocStringSeparator"] = 11] = "_DocStringSeparator";
  RuleType2[RuleType2["_TableRow"] = 12] = "_TableRow";
  RuleType2[RuleType2["_Language"] = 13] = "_Language";
  RuleType2[RuleType2["_Other"] = 14] = "_Other";
  RuleType2[RuleType2["GherkinDocument"] = 15] = "GherkinDocument";
  RuleType2[RuleType2["Feature"] = 16] = "Feature";
  RuleType2[RuleType2["FeatureHeader"] = 17] = "FeatureHeader";
  RuleType2[RuleType2["Rule"] = 18] = "Rule";
  RuleType2[RuleType2["RuleHeader"] = 19] = "RuleHeader";
  RuleType2[RuleType2["Background"] = 20] = "Background";
  RuleType2[RuleType2["ScenarioDefinition"] = 21] = "ScenarioDefinition";
  RuleType2[RuleType2["Scenario"] = 22] = "Scenario";
  RuleType2[RuleType2["ExamplesDefinition"] = 23] = "ExamplesDefinition";
  RuleType2[RuleType2["Examples"] = 24] = "Examples";
  RuleType2[RuleType2["ExamplesTable"] = 25] = "ExamplesTable";
  RuleType2[RuleType2["Step"] = 26] = "Step";
  RuleType2[RuleType2["StepArg"] = 27] = "StepArg";
  RuleType2[RuleType2["DataTableAndMaybeDocString"] = 28] = "DataTableAndMaybeDocString";
  RuleType2[RuleType2["DocStringAndMaybeDataTable"] = 29] = "DocStringAndMaybeDataTable";
  RuleType2[RuleType2["DataTable"] = 30] = "DataTable";
  RuleType2[RuleType2["DocString"] = 31] = "DocString";
  RuleType2[RuleType2["Tags"] = 32] = "Tags";
  RuleType2[RuleType2["DescriptionHelper"] = 33] = "DescriptionHelper";
  RuleType2[RuleType2["Description"] = 34] = "Description";
})(RuleType || (RuleType = {}));
var Parser = class {
  builder;
  tokenMatcher;
  stopAtFirstError = false;
  context;
  constructor(builder, tokenMatcher) {
    this.builder = builder;
    this.tokenMatcher = tokenMatcher;
  }
  parse(gherkinSource) {
    const tokenScanner = new TokenScanner(gherkinSource, (line, location) => {
      const gherkinLine = line === null || line === void 0 ? null : new GherkinLine(line, location.line);
      return new Token(gherkinLine, location);
    });
    this.builder.reset();
    this.tokenMatcher.reset();
    this.context = {
      tokenScanner,
      tokenQueue: [],
      errors: []
    };
    this.startRule(this.context, RuleType.GherkinDocument);
    let state = 0;
    let token = null;
    while (true) {
      token = this.readToken(this.context);
      state = this.matchToken(state, token, this.context);
      if (token.isEof)
        break;
    }
    this.endRule(this.context);
    if (this.context.errors.length > 0) {
      throw CompositeParserException.create(this.context.errors);
    }
    return this.getResult();
  }
  addError(context, error) {
    if (!context.errors.map((e) => {
      return e.message;
    }).includes(error.message)) {
      context.errors.push(error);
      if (context.errors.length > 10)
        throw CompositeParserException.create(context.errors);
    }
  }
  startRule(context, ruleType) {
    this.handleAstError(context, () => this.builder.startRule(ruleType));
  }
  endRule(context) {
    this.handleAstError(context, () => this.builder.endRule());
  }
  build(context, token) {
    this.handleAstError(context, () => this.builder.build(token));
  }
  getResult() {
    return this.builder.getResult();
  }
  handleAstError(context, action) {
    this.handleExternalError(context, true, action);
  }
  handleExternalError(context, defaultValue, action) {
    if (this.stopAtFirstError)
      return action();
    try {
      return action();
    } catch (e) {
      if (e instanceof CompositeParserException) {
        e.errors.forEach((error) => this.addError(context, error));
      } else if (e instanceof ParserException || e instanceof AstBuilderException || e instanceof UnexpectedTokenException || e instanceof NoSuchLanguageException) {
        this.addError(context, e);
      } else {
        throw e;
      }
    }
    return defaultValue;
  }
  readToken(context) {
    return context.tokenQueue.length > 0 ? context.tokenQueue.shift() : context.tokenScanner.read();
  }
  matchToken(state, token, context) {
    switch (state) {
      case 0:
        return this.matchTokenAt_0(token, context);
      case 1:
        return this.matchTokenAt_1(token, context);
      case 2:
        return this.matchTokenAt_2(token, context);
      case 3:
        return this.matchTokenAt_3(token, context);
      case 4:
        return this.matchTokenAt_4(token, context);
      case 5:
        return this.matchTokenAt_5(token, context);
      case 6:
        return this.matchTokenAt_6(token, context);
      case 7:
        return this.matchTokenAt_7(token, context);
      case 8:
        return this.matchTokenAt_8(token, context);
      case 9:
        return this.matchTokenAt_9(token, context);
      case 10:
        return this.matchTokenAt_10(token, context);
      case 11:
        return this.matchTokenAt_11(token, context);
      case 12:
        return this.matchTokenAt_12(token, context);
      case 13:
        return this.matchTokenAt_13(token, context);
      case 14:
        return this.matchTokenAt_14(token, context);
      case 15:
        return this.matchTokenAt_15(token, context);
      case 16:
        return this.matchTokenAt_16(token, context);
      case 17:
        return this.matchTokenAt_17(token, context);
      case 18:
        return this.matchTokenAt_18(token, context);
      case 19:
        return this.matchTokenAt_19(token, context);
      case 20:
        return this.matchTokenAt_20(token, context);
      case 21:
        return this.matchTokenAt_21(token, context);
      case 22:
        return this.matchTokenAt_22(token, context);
      case 23:
        return this.matchTokenAt_23(token, context);
      case 24:
        return this.matchTokenAt_24(token, context);
      case 25:
        return this.matchTokenAt_25(token, context);
      case 26:
        return this.matchTokenAt_26(token, context);
      case 27:
        return this.matchTokenAt_27(token, context);
      case 28:
        return this.matchTokenAt_28(token, context);
      case 29:
        return this.matchTokenAt_29(token, context);
      case 30:
        return this.matchTokenAt_30(token, context);
      case 31:
        return this.matchTokenAt_31(token, context);
      case 32:
        return this.matchTokenAt_32(token, context);
      case 33:
        return this.matchTokenAt_33(token, context);
      case 34:
        return this.matchTokenAt_34(token, context);
      case 35:
        return this.matchTokenAt_35(token, context);
      case 36:
        return this.matchTokenAt_36(token, context);
      case 37:
        return this.matchTokenAt_37(token, context);
      case 38:
        return this.matchTokenAt_38(token, context);
      case 39:
        return this.matchTokenAt_39(token, context);
      case 40:
        return this.matchTokenAt_40(token, context);
      case 41:
        return this.matchTokenAt_41(token, context);
      case 43:
        return this.matchTokenAt_43(token, context);
      case 44:
        return this.matchTokenAt_44(token, context);
      case 45:
        return this.matchTokenAt_45(token, context);
      case 46:
        return this.matchTokenAt_46(token, context);
      case 47:
        return this.matchTokenAt_47(token, context);
      case 48:
        return this.matchTokenAt_48(token, context);
      case 49:
        return this.matchTokenAt_49(token, context);
      case 50:
        return this.matchTokenAt_50(token, context);
      case 51:
        return this.matchTokenAt_51(token, context);
      case 52:
        return this.matchTokenAt_52(token, context);
      case 53:
        return this.matchTokenAt_53(token, context);
      case 54:
        return this.matchTokenAt_54(token, context);
      default:
        throw new Error("Unknown state: " + state);
    }
  }
  // Start
  matchTokenAt_0(token, context) {
    if (this.match_EOF(context, token)) {
      this.build(context, token);
      return 42;
    }
    if (this.match_Language(context, token)) {
      this.startRule(context, RuleType.Feature);
      this.startRule(context, RuleType.FeatureHeader);
      this.build(context, token);
      return 1;
    }
    if (this.match_TagLine(context, token)) {
      this.startRule(context, RuleType.Feature);
      this.startRule(context, RuleType.FeatureHeader);
      this.startRule(context, RuleType.Tags);
      this.build(context, token);
      return 2;
    }
    if (this.match_FeatureLine(context, token)) {
      this.startRule(context, RuleType.Feature);
      this.startRule(context, RuleType.FeatureHeader);
      this.build(context, token);
      return 3;
    }
    if (this.match_Comment(context, token)) {
      this.build(context, token);
      return 0;
    }
    if (this.match_Empty(context, token)) {
      this.build(context, token);
      return 0;
    }
    const expectedTokens = ["#EOF", "#Language", "#TagLine", "#FeatureLine", "#Comment", "#Empty"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 0;
  }
  // GherkinDocument:0>Feature:0>FeatureHeader:0>#Language:0
  matchTokenAt_1(token, context) {
    if (this.match_TagLine(context, token)) {
      this.startRule(context, RuleType.Tags);
      this.build(context, token);
      return 2;
    }
    if (this.match_FeatureLine(context, token)) {
      this.build(context, token);
      return 3;
    }
    if (this.match_Comment(context, token)) {
      this.build(context, token);
      return 1;
    }
    if (this.match_Empty(context, token)) {
      this.build(context, token);
      return 1;
    }
    const expectedTokens = ["#TagLine", "#FeatureLine", "#Comment", "#Empty"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 1;
  }
  // GherkinDocument:0>Feature:0>FeatureHeader:1>Tags:0>#TagLine:0
  matchTokenAt_2(token, context) {
    if (this.match_TagLine(context, token)) {
      this.build(context, token);
      return 2;
    }
    if (this.match_FeatureLine(context, token)) {
      this.endRule(context);
      this.build(context, token);
      return 3;
    }
    if (this.match_Comment(context, token)) {
      this.build(context, token);
      return 2;
    }
    if (this.match_Empty(context, token)) {
      this.build(context, token);
      return 2;
    }
    const expectedTokens = ["#TagLine", "#FeatureLine", "#Comment", "#Empty"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 2;
  }
  // GherkinDocument:0>Feature:0>FeatureHeader:2>#FeatureLine:0
  matchTokenAt_3(token, context) {
    if (this.match_EOF(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.build(context, token);
      return 42;
    }
    if (this.match_Empty(context, token)) {
      this.build(context, token);
      return 3;
    }
    if (this.match_Comment(context, token)) {
      this.startRule(context, RuleType.Description);
      this.build(context, token);
      return 4;
    }
    if (this.match_BackgroundLine(context, token)) {
      this.endRule(context);
      this.startRule(context, RuleType.Background);
      this.build(context, token);
      return 5;
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_0(context, token)) {
        this.endRule(context);
        this.startRule(context, RuleType.ScenarioDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 11;
      }
    }
    if (this.match_TagLine(context, token)) {
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.startRule(context, RuleType.Tags);
      this.build(context, token);
      return 22;
    }
    if (this.match_ScenarioLine(context, token)) {
      this.endRule(context);
      this.startRule(context, RuleType.ScenarioDefinition);
      this.startRule(context, RuleType.Scenario);
      this.build(context, token);
      return 12;
    }
    if (this.match_RuleLine(context, token)) {
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.build(context, token);
      return 23;
    }
    if (this.match_Other(context, token)) {
      this.startRule(context, RuleType.Description);
      this.build(context, token);
      return 4;
    }
    const expectedTokens = ["#EOF", "#Empty", "#Comment", "#BackgroundLine", "#TagLine", "#ScenarioLine", "#RuleLine", "#Other"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 3;
  }
  // GherkinDocument:0>Feature:0>FeatureHeader:3>DescriptionHelper:1>Description:0>__alt1:0>#Other:0
  matchTokenAt_4(token, context) {
    if (this.match_EOF(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.build(context, token);
      return 42;
    }
    if (this.match_Comment(context, token)) {
      this.build(context, token);
      return 4;
    }
    if (this.match_BackgroundLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Background);
      this.build(context, token);
      return 5;
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_0(context, token)) {
        this.endRule(context);
        this.endRule(context);
        this.startRule(context, RuleType.ScenarioDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 11;
      }
    }
    if (this.match_TagLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.startRule(context, RuleType.Tags);
      this.build(context, token);
      return 22;
    }
    if (this.match_ScenarioLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.ScenarioDefinition);
      this.startRule(context, RuleType.Scenario);
      this.build(context, token);
      return 12;
    }
    if (this.match_RuleLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.build(context, token);
      return 23;
    }
    if (this.match_Other(context, token)) {
      this.build(context, token);
      return 4;
    }
    const expectedTokens = ["#EOF", "#Comment", "#BackgroundLine", "#TagLine", "#ScenarioLine", "#RuleLine", "#Other"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 4;
  }
  // GherkinDocument:0>Feature:1>Background:0>#BackgroundLine:0
  matchTokenAt_5(token, context) {
    if (this.match_EOF(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.build(context, token);
      return 42;
    }
    if (this.match_Empty(context, token)) {
      this.build(context, token);
      return 5;
    }
    if (this.match_Comment(context, token)) {
      this.startRule(context, RuleType.Description);
      this.build(context, token);
      return 6;
    }
    if (this.match_StepLine(context, token)) {
      this.startRule(context, RuleType.Step);
      this.build(context, token);
      return 7;
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_0(context, token)) {
        this.endRule(context);
        this.startRule(context, RuleType.ScenarioDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 11;
      }
    }
    if (this.match_TagLine(context, token)) {
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.startRule(context, RuleType.Tags);
      this.build(context, token);
      return 22;
    }
    if (this.match_ScenarioLine(context, token)) {
      this.endRule(context);
      this.startRule(context, RuleType.ScenarioDefinition);
      this.startRule(context, RuleType.Scenario);
      this.build(context, token);
      return 12;
    }
    if (this.match_RuleLine(context, token)) {
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.build(context, token);
      return 23;
    }
    if (this.match_Other(context, token)) {
      this.startRule(context, RuleType.Description);
      this.build(context, token);
      return 6;
    }
    const expectedTokens = ["#EOF", "#Empty", "#Comment", "#StepLine", "#TagLine", "#ScenarioLine", "#RuleLine", "#Other"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 5;
  }
  // GherkinDocument:0>Feature:1>Background:1>DescriptionHelper:1>Description:0>__alt1:0>#Other:0
  matchTokenAt_6(token, context) {
    if (this.match_EOF(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.build(context, token);
      return 42;
    }
    if (this.match_Comment(context, token)) {
      this.build(context, token);
      return 6;
    }
    if (this.match_StepLine(context, token)) {
      this.endRule(context);
      this.startRule(context, RuleType.Step);
      this.build(context, token);
      return 7;
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_0(context, token)) {
        this.endRule(context);
        this.endRule(context);
        this.startRule(context, RuleType.ScenarioDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 11;
      }
    }
    if (this.match_TagLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.startRule(context, RuleType.Tags);
      this.build(context, token);
      return 22;
    }
    if (this.match_ScenarioLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.ScenarioDefinition);
      this.startRule(context, RuleType.Scenario);
      this.build(context, token);
      return 12;
    }
    if (this.match_RuleLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.build(context, token);
      return 23;
    }
    if (this.match_Other(context, token)) {
      this.build(context, token);
      return 6;
    }
    const expectedTokens = ["#EOF", "#Comment", "#StepLine", "#TagLine", "#ScenarioLine", "#RuleLine", "#Other"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 6;
  }
  // GherkinDocument:0>Feature:1>Background:2>Step:0>#StepLine:0
  matchTokenAt_7(token, context) {
    if (this.match_EOF(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.build(context, token);
      return 42;
    }
    if (this.match_TableRow(context, token)) {
      this.startRule(context, RuleType.DataTable);
      this.build(context, token);
      return 8;
    }
    if (this.match_DocStringSeparator(context, token)) {
      this.startRule(context, RuleType.DocString);
      this.build(context, token);
      return 52;
    }
    if (this.match_StepLine(context, token)) {
      this.endRule(context);
      this.startRule(context, RuleType.Step);
      this.build(context, token);
      return 7;
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_0(context, token)) {
        this.endRule(context);
        this.endRule(context);
        this.startRule(context, RuleType.ScenarioDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 11;
      }
    }
    if (this.match_TagLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.startRule(context, RuleType.Tags);
      this.build(context, token);
      return 22;
    }
    if (this.match_ScenarioLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.ScenarioDefinition);
      this.startRule(context, RuleType.Scenario);
      this.build(context, token);
      return 12;
    }
    if (this.match_RuleLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.build(context, token);
      return 23;
    }
    if (this.match_Comment(context, token)) {
      this.build(context, token);
      return 7;
    }
    if (this.match_Empty(context, token)) {
      this.build(context, token);
      return 7;
    }
    const expectedTokens = ["#EOF", "#TableRow", "#DocStringSeparator", "#StepLine", "#TagLine", "#ScenarioLine", "#RuleLine", "#Comment", "#Empty"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 7;
  }
  // GherkinDocument:0>Feature:1>Background:2>Step:1>StepArg:0>__alt0:0>DataTableAndMaybeDocString:0>DataTable:0>#TableRow:0
  matchTokenAt_8(token, context) {
    if (this.match_EOF(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.build(context, token);
      return 42;
    }
    if (this.match_TableRow(context, token)) {
      this.build(context, token);
      return 8;
    }
    if (this.match_DocStringSeparator(context, token)) {
      this.endRule(context);
      this.startRule(context, RuleType.DocString);
      this.build(context, token);
      return 9;
    }
    if (this.match_StepLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Step);
      this.build(context, token);
      return 7;
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_0(context, token)) {
        this.endRule(context);
        this.endRule(context);
        this.endRule(context);
        this.startRule(context, RuleType.ScenarioDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 11;
      }
    }
    if (this.match_TagLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.startRule(context, RuleType.Tags);
      this.build(context, token);
      return 22;
    }
    if (this.match_ScenarioLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.ScenarioDefinition);
      this.startRule(context, RuleType.Scenario);
      this.build(context, token);
      return 12;
    }
    if (this.match_RuleLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.build(context, token);
      return 23;
    }
    if (this.match_Comment(context, token)) {
      this.build(context, token);
      return 8;
    }
    if (this.match_Empty(context, token)) {
      this.build(context, token);
      return 8;
    }
    const expectedTokens = ["#EOF", "#TableRow", "#DocStringSeparator", "#StepLine", "#TagLine", "#ScenarioLine", "#RuleLine", "#Comment", "#Empty"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 8;
  }
  // GherkinDocument:0>Feature:1>Background:2>Step:1>StepArg:0>__alt0:0>DataTableAndMaybeDocString:1>DocString:0>#DocStringSeparator:0
  matchTokenAt_9(token, context) {
    if (this.match_DocStringSeparator(context, token)) {
      this.build(context, token);
      return 10;
    }
    if (this.match_Other(context, token)) {
      this.build(context, token);
      return 9;
    }
    const expectedTokens = ["#DocStringSeparator", "#Other"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 9;
  }
  // GherkinDocument:0>Feature:1>Background:2>Step:1>StepArg:0>__alt0:0>DataTableAndMaybeDocString:1>DocString:2>#DocStringSeparator:0
  matchTokenAt_10(token, context) {
    if (this.match_EOF(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.build(context, token);
      return 42;
    }
    if (this.match_StepLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Step);
      this.build(context, token);
      return 7;
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_0(context, token)) {
        this.endRule(context);
        this.endRule(context);
        this.endRule(context);
        this.startRule(context, RuleType.ScenarioDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 11;
      }
    }
    if (this.match_TagLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.startRule(context, RuleType.Tags);
      this.build(context, token);
      return 22;
    }
    if (this.match_ScenarioLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.ScenarioDefinition);
      this.startRule(context, RuleType.Scenario);
      this.build(context, token);
      return 12;
    }
    if (this.match_RuleLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.build(context, token);
      return 23;
    }
    if (this.match_Comment(context, token)) {
      this.build(context, token);
      return 10;
    }
    if (this.match_Empty(context, token)) {
      this.build(context, token);
      return 10;
    }
    const expectedTokens = ["#EOF", "#StepLine", "#TagLine", "#ScenarioLine", "#RuleLine", "#Comment", "#Empty"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 10;
  }
  // GherkinDocument:0>Feature:2>ScenarioDefinition:0>Tags:0>#TagLine:0
  matchTokenAt_11(token, context) {
    if (this.match_TagLine(context, token)) {
      this.build(context, token);
      return 11;
    }
    if (this.match_ScenarioLine(context, token)) {
      this.endRule(context);
      this.startRule(context, RuleType.Scenario);
      this.build(context, token);
      return 12;
    }
    if (this.match_Comment(context, token)) {
      this.build(context, token);
      return 11;
    }
    if (this.match_Empty(context, token)) {
      this.build(context, token);
      return 11;
    }
    const expectedTokens = ["#TagLine", "#ScenarioLine", "#Comment", "#Empty"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 11;
  }
  // GherkinDocument:0>Feature:2>ScenarioDefinition:1>Scenario:0>#ScenarioLine:0
  matchTokenAt_12(token, context) {
    if (this.match_EOF(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.build(context, token);
      return 42;
    }
    if (this.match_Empty(context, token)) {
      this.build(context, token);
      return 12;
    }
    if (this.match_Comment(context, token)) {
      this.startRule(context, RuleType.Description);
      this.build(context, token);
      return 13;
    }
    if (this.match_StepLine(context, token)) {
      this.startRule(context, RuleType.Step);
      this.build(context, token);
      return 14;
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_1(context, token)) {
        this.startRule(context, RuleType.ExamplesDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 18;
      }
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_0(context, token)) {
        this.endRule(context);
        this.endRule(context);
        this.startRule(context, RuleType.ScenarioDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 11;
      }
    }
    if (this.match_TagLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.startRule(context, RuleType.Tags);
      this.build(context, token);
      return 22;
    }
    if (this.match_ExamplesLine(context, token)) {
      this.startRule(context, RuleType.ExamplesDefinition);
      this.startRule(context, RuleType.Examples);
      this.build(context, token);
      return 19;
    }
    if (this.match_ScenarioLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.ScenarioDefinition);
      this.startRule(context, RuleType.Scenario);
      this.build(context, token);
      return 12;
    }
    if (this.match_RuleLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.build(context, token);
      return 23;
    }
    if (this.match_Other(context, token)) {
      this.startRule(context, RuleType.Description);
      this.build(context, token);
      return 13;
    }
    const expectedTokens = ["#EOF", "#Empty", "#Comment", "#StepLine", "#TagLine", "#ExamplesLine", "#ScenarioLine", "#RuleLine", "#Other"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 12;
  }
  // GherkinDocument:0>Feature:2>ScenarioDefinition:1>Scenario:1>DescriptionHelper:1>Description:0>__alt1:0>#Other:0
  matchTokenAt_13(token, context) {
    if (this.match_EOF(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.build(context, token);
      return 42;
    }
    if (this.match_Comment(context, token)) {
      this.build(context, token);
      return 13;
    }
    if (this.match_StepLine(context, token)) {
      this.endRule(context);
      this.startRule(context, RuleType.Step);
      this.build(context, token);
      return 14;
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_1(context, token)) {
        this.endRule(context);
        this.startRule(context, RuleType.ExamplesDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 18;
      }
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_0(context, token)) {
        this.endRule(context);
        this.endRule(context);
        this.endRule(context);
        this.startRule(context, RuleType.ScenarioDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 11;
      }
    }
    if (this.match_TagLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.startRule(context, RuleType.Tags);
      this.build(context, token);
      return 22;
    }
    if (this.match_ExamplesLine(context, token)) {
      this.endRule(context);
      this.startRule(context, RuleType.ExamplesDefinition);
      this.startRule(context, RuleType.Examples);
      this.build(context, token);
      return 19;
    }
    if (this.match_ScenarioLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.ScenarioDefinition);
      this.startRule(context, RuleType.Scenario);
      this.build(context, token);
      return 12;
    }
    if (this.match_RuleLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.build(context, token);
      return 23;
    }
    if (this.match_Other(context, token)) {
      this.build(context, token);
      return 13;
    }
    const expectedTokens = ["#EOF", "#Comment", "#StepLine", "#TagLine", "#ExamplesLine", "#ScenarioLine", "#RuleLine", "#Other"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 13;
  }
  // GherkinDocument:0>Feature:2>ScenarioDefinition:1>Scenario:2>Step:0>#StepLine:0
  matchTokenAt_14(token, context) {
    if (this.match_EOF(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.build(context, token);
      return 42;
    }
    if (this.match_TableRow(context, token)) {
      this.startRule(context, RuleType.DataTable);
      this.build(context, token);
      return 15;
    }
    if (this.match_DocStringSeparator(context, token)) {
      this.startRule(context, RuleType.DocString);
      this.build(context, token);
      return 49;
    }
    if (this.match_StepLine(context, token)) {
      this.endRule(context);
      this.startRule(context, RuleType.Step);
      this.build(context, token);
      return 14;
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_1(context, token)) {
        this.endRule(context);
        this.startRule(context, RuleType.ExamplesDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 18;
      }
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_0(context, token)) {
        this.endRule(context);
        this.endRule(context);
        this.endRule(context);
        this.startRule(context, RuleType.ScenarioDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 11;
      }
    }
    if (this.match_TagLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.startRule(context, RuleType.Tags);
      this.build(context, token);
      return 22;
    }
    if (this.match_ExamplesLine(context, token)) {
      this.endRule(context);
      this.startRule(context, RuleType.ExamplesDefinition);
      this.startRule(context, RuleType.Examples);
      this.build(context, token);
      return 19;
    }
    if (this.match_ScenarioLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.ScenarioDefinition);
      this.startRule(context, RuleType.Scenario);
      this.build(context, token);
      return 12;
    }
    if (this.match_RuleLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.build(context, token);
      return 23;
    }
    if (this.match_Comment(context, token)) {
      this.build(context, token);
      return 14;
    }
    if (this.match_Empty(context, token)) {
      this.build(context, token);
      return 14;
    }
    const expectedTokens = ["#EOF", "#TableRow", "#DocStringSeparator", "#StepLine", "#TagLine", "#ExamplesLine", "#ScenarioLine", "#RuleLine", "#Comment", "#Empty"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 14;
  }
  // GherkinDocument:0>Feature:2>ScenarioDefinition:1>Scenario:2>Step:1>StepArg:0>__alt0:0>DataTableAndMaybeDocString:0>DataTable:0>#TableRow:0
  matchTokenAt_15(token, context) {
    if (this.match_EOF(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.build(context, token);
      return 42;
    }
    if (this.match_TableRow(context, token)) {
      this.build(context, token);
      return 15;
    }
    if (this.match_DocStringSeparator(context, token)) {
      this.endRule(context);
      this.startRule(context, RuleType.DocString);
      this.build(context, token);
      return 16;
    }
    if (this.match_StepLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Step);
      this.build(context, token);
      return 14;
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_1(context, token)) {
        this.endRule(context);
        this.endRule(context);
        this.startRule(context, RuleType.ExamplesDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 18;
      }
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_0(context, token)) {
        this.endRule(context);
        this.endRule(context);
        this.endRule(context);
        this.endRule(context);
        this.startRule(context, RuleType.ScenarioDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 11;
      }
    }
    if (this.match_TagLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.startRule(context, RuleType.Tags);
      this.build(context, token);
      return 22;
    }
    if (this.match_ExamplesLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.ExamplesDefinition);
      this.startRule(context, RuleType.Examples);
      this.build(context, token);
      return 19;
    }
    if (this.match_ScenarioLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.ScenarioDefinition);
      this.startRule(context, RuleType.Scenario);
      this.build(context, token);
      return 12;
    }
    if (this.match_RuleLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.build(context, token);
      return 23;
    }
    if (this.match_Comment(context, token)) {
      this.build(context, token);
      return 15;
    }
    if (this.match_Empty(context, token)) {
      this.build(context, token);
      return 15;
    }
    const expectedTokens = ["#EOF", "#TableRow", "#DocStringSeparator", "#StepLine", "#TagLine", "#ExamplesLine", "#ScenarioLine", "#RuleLine", "#Comment", "#Empty"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 15;
  }
  // GherkinDocument:0>Feature:2>ScenarioDefinition:1>Scenario:2>Step:1>StepArg:0>__alt0:0>DataTableAndMaybeDocString:1>DocString:0>#DocStringSeparator:0
  matchTokenAt_16(token, context) {
    if (this.match_DocStringSeparator(context, token)) {
      this.build(context, token);
      return 17;
    }
    if (this.match_Other(context, token)) {
      this.build(context, token);
      return 16;
    }
    const expectedTokens = ["#DocStringSeparator", "#Other"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 16;
  }
  // GherkinDocument:0>Feature:2>ScenarioDefinition:1>Scenario:2>Step:1>StepArg:0>__alt0:0>DataTableAndMaybeDocString:1>DocString:2>#DocStringSeparator:0
  matchTokenAt_17(token, context) {
    if (this.match_EOF(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.build(context, token);
      return 42;
    }
    if (this.match_StepLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Step);
      this.build(context, token);
      return 14;
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_1(context, token)) {
        this.endRule(context);
        this.endRule(context);
        this.startRule(context, RuleType.ExamplesDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 18;
      }
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_0(context, token)) {
        this.endRule(context);
        this.endRule(context);
        this.endRule(context);
        this.endRule(context);
        this.startRule(context, RuleType.ScenarioDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 11;
      }
    }
    if (this.match_TagLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.startRule(context, RuleType.Tags);
      this.build(context, token);
      return 22;
    }
    if (this.match_ExamplesLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.ExamplesDefinition);
      this.startRule(context, RuleType.Examples);
      this.build(context, token);
      return 19;
    }
    if (this.match_ScenarioLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.ScenarioDefinition);
      this.startRule(context, RuleType.Scenario);
      this.build(context, token);
      return 12;
    }
    if (this.match_RuleLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.build(context, token);
      return 23;
    }
    if (this.match_Comment(context, token)) {
      this.build(context, token);
      return 17;
    }
    if (this.match_Empty(context, token)) {
      this.build(context, token);
      return 17;
    }
    const expectedTokens = ["#EOF", "#StepLine", "#TagLine", "#ExamplesLine", "#ScenarioLine", "#RuleLine", "#Comment", "#Empty"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 17;
  }
  // GherkinDocument:0>Feature:2>ScenarioDefinition:1>Scenario:3>ExamplesDefinition:0>Tags:0>#TagLine:0
  matchTokenAt_18(token, context) {
    if (this.match_TagLine(context, token)) {
      this.build(context, token);
      return 18;
    }
    if (this.match_ExamplesLine(context, token)) {
      this.endRule(context);
      this.startRule(context, RuleType.Examples);
      this.build(context, token);
      return 19;
    }
    if (this.match_Comment(context, token)) {
      this.build(context, token);
      return 18;
    }
    if (this.match_Empty(context, token)) {
      this.build(context, token);
      return 18;
    }
    const expectedTokens = ["#TagLine", "#ExamplesLine", "#Comment", "#Empty"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 18;
  }
  // GherkinDocument:0>Feature:2>ScenarioDefinition:1>Scenario:3>ExamplesDefinition:1>Examples:0>#ExamplesLine:0
  matchTokenAt_19(token, context) {
    if (this.match_EOF(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.build(context, token);
      return 42;
    }
    if (this.match_Empty(context, token)) {
      this.build(context, token);
      return 19;
    }
    if (this.match_Comment(context, token)) {
      this.startRule(context, RuleType.Description);
      this.build(context, token);
      return 20;
    }
    if (this.match_TableRow(context, token)) {
      this.startRule(context, RuleType.ExamplesTable);
      this.build(context, token);
      return 21;
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_1(context, token)) {
        this.endRule(context);
        this.endRule(context);
        this.startRule(context, RuleType.ExamplesDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 18;
      }
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_0(context, token)) {
        this.endRule(context);
        this.endRule(context);
        this.endRule(context);
        this.endRule(context);
        this.startRule(context, RuleType.ScenarioDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 11;
      }
    }
    if (this.match_TagLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.startRule(context, RuleType.Tags);
      this.build(context, token);
      return 22;
    }
    if (this.match_ExamplesLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.ExamplesDefinition);
      this.startRule(context, RuleType.Examples);
      this.build(context, token);
      return 19;
    }
    if (this.match_ScenarioLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.ScenarioDefinition);
      this.startRule(context, RuleType.Scenario);
      this.build(context, token);
      return 12;
    }
    if (this.match_RuleLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.build(context, token);
      return 23;
    }
    if (this.match_Other(context, token)) {
      this.startRule(context, RuleType.Description);
      this.build(context, token);
      return 20;
    }
    const expectedTokens = ["#EOF", "#Empty", "#Comment", "#TableRow", "#TagLine", "#ExamplesLine", "#ScenarioLine", "#RuleLine", "#Other"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 19;
  }
  // GherkinDocument:0>Feature:2>ScenarioDefinition:1>Scenario:3>ExamplesDefinition:1>Examples:1>DescriptionHelper:1>Description:0>__alt1:0>#Other:0
  matchTokenAt_20(token, context) {
    if (this.match_EOF(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.build(context, token);
      return 42;
    }
    if (this.match_Comment(context, token)) {
      this.build(context, token);
      return 20;
    }
    if (this.match_TableRow(context, token)) {
      this.endRule(context);
      this.startRule(context, RuleType.ExamplesTable);
      this.build(context, token);
      return 21;
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_1(context, token)) {
        this.endRule(context);
        this.endRule(context);
        this.endRule(context);
        this.startRule(context, RuleType.ExamplesDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 18;
      }
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_0(context, token)) {
        this.endRule(context);
        this.endRule(context);
        this.endRule(context);
        this.endRule(context);
        this.endRule(context);
        this.startRule(context, RuleType.ScenarioDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 11;
      }
    }
    if (this.match_TagLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.startRule(context, RuleType.Tags);
      this.build(context, token);
      return 22;
    }
    if (this.match_ExamplesLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.ExamplesDefinition);
      this.startRule(context, RuleType.Examples);
      this.build(context, token);
      return 19;
    }
    if (this.match_ScenarioLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.ScenarioDefinition);
      this.startRule(context, RuleType.Scenario);
      this.build(context, token);
      return 12;
    }
    if (this.match_RuleLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.build(context, token);
      return 23;
    }
    if (this.match_Other(context, token)) {
      this.build(context, token);
      return 20;
    }
    const expectedTokens = ["#EOF", "#Comment", "#TableRow", "#TagLine", "#ExamplesLine", "#ScenarioLine", "#RuleLine", "#Other"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 20;
  }
  // GherkinDocument:0>Feature:2>ScenarioDefinition:1>Scenario:3>ExamplesDefinition:1>Examples:2>ExamplesTable:0>#TableRow:0
  matchTokenAt_21(token, context) {
    if (this.match_EOF(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.build(context, token);
      return 42;
    }
    if (this.match_TableRow(context, token)) {
      this.build(context, token);
      return 21;
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_1(context, token)) {
        this.endRule(context);
        this.endRule(context);
        this.endRule(context);
        this.startRule(context, RuleType.ExamplesDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 18;
      }
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_0(context, token)) {
        this.endRule(context);
        this.endRule(context);
        this.endRule(context);
        this.endRule(context);
        this.endRule(context);
        this.startRule(context, RuleType.ScenarioDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 11;
      }
    }
    if (this.match_TagLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.startRule(context, RuleType.Tags);
      this.build(context, token);
      return 22;
    }
    if (this.match_ExamplesLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.ExamplesDefinition);
      this.startRule(context, RuleType.Examples);
      this.build(context, token);
      return 19;
    }
    if (this.match_ScenarioLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.ScenarioDefinition);
      this.startRule(context, RuleType.Scenario);
      this.build(context, token);
      return 12;
    }
    if (this.match_RuleLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.build(context, token);
      return 23;
    }
    if (this.match_Comment(context, token)) {
      this.build(context, token);
      return 21;
    }
    if (this.match_Empty(context, token)) {
      this.build(context, token);
      return 21;
    }
    const expectedTokens = ["#EOF", "#TableRow", "#TagLine", "#ExamplesLine", "#ScenarioLine", "#RuleLine", "#Comment", "#Empty"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 21;
  }
  // GherkinDocument:0>Feature:3>Rule:0>RuleHeader:0>Tags:0>#TagLine:0
  matchTokenAt_22(token, context) {
    if (this.match_TagLine(context, token)) {
      this.build(context, token);
      return 22;
    }
    if (this.match_RuleLine(context, token)) {
      this.endRule(context);
      this.build(context, token);
      return 23;
    }
    if (this.match_Comment(context, token)) {
      this.build(context, token);
      return 22;
    }
    if (this.match_Empty(context, token)) {
      this.build(context, token);
      return 22;
    }
    const expectedTokens = ["#TagLine", "#RuleLine", "#Comment", "#Empty"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 22;
  }
  // GherkinDocument:0>Feature:3>Rule:0>RuleHeader:1>#RuleLine:0
  matchTokenAt_23(token, context) {
    if (this.match_EOF(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.build(context, token);
      return 42;
    }
    if (this.match_Empty(context, token)) {
      this.build(context, token);
      return 23;
    }
    if (this.match_Comment(context, token)) {
      this.startRule(context, RuleType.Description);
      this.build(context, token);
      return 24;
    }
    if (this.match_BackgroundLine(context, token)) {
      this.endRule(context);
      this.startRule(context, RuleType.Background);
      this.build(context, token);
      return 25;
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_0(context, token)) {
        this.endRule(context);
        this.startRule(context, RuleType.ScenarioDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 31;
      }
    }
    if (this.match_TagLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.startRule(context, RuleType.Tags);
      this.build(context, token);
      return 22;
    }
    if (this.match_ScenarioLine(context, token)) {
      this.endRule(context);
      this.startRule(context, RuleType.ScenarioDefinition);
      this.startRule(context, RuleType.Scenario);
      this.build(context, token);
      return 32;
    }
    if (this.match_RuleLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.build(context, token);
      return 23;
    }
    if (this.match_Other(context, token)) {
      this.startRule(context, RuleType.Description);
      this.build(context, token);
      return 24;
    }
    const expectedTokens = ["#EOF", "#Empty", "#Comment", "#BackgroundLine", "#TagLine", "#ScenarioLine", "#RuleLine", "#Other"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 23;
  }
  // GherkinDocument:0>Feature:3>Rule:0>RuleHeader:2>DescriptionHelper:1>Description:0>__alt1:0>#Other:0
  matchTokenAt_24(token, context) {
    if (this.match_EOF(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.build(context, token);
      return 42;
    }
    if (this.match_Comment(context, token)) {
      this.build(context, token);
      return 24;
    }
    if (this.match_BackgroundLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Background);
      this.build(context, token);
      return 25;
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_0(context, token)) {
        this.endRule(context);
        this.endRule(context);
        this.startRule(context, RuleType.ScenarioDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 31;
      }
    }
    if (this.match_TagLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.startRule(context, RuleType.Tags);
      this.build(context, token);
      return 22;
    }
    if (this.match_ScenarioLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.ScenarioDefinition);
      this.startRule(context, RuleType.Scenario);
      this.build(context, token);
      return 32;
    }
    if (this.match_RuleLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.build(context, token);
      return 23;
    }
    if (this.match_Other(context, token)) {
      this.build(context, token);
      return 24;
    }
    const expectedTokens = ["#EOF", "#Comment", "#BackgroundLine", "#TagLine", "#ScenarioLine", "#RuleLine", "#Other"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 24;
  }
  // GherkinDocument:0>Feature:3>Rule:1>Background:0>#BackgroundLine:0
  matchTokenAt_25(token, context) {
    if (this.match_EOF(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.build(context, token);
      return 42;
    }
    if (this.match_Empty(context, token)) {
      this.build(context, token);
      return 25;
    }
    if (this.match_Comment(context, token)) {
      this.startRule(context, RuleType.Description);
      this.build(context, token);
      return 26;
    }
    if (this.match_StepLine(context, token)) {
      this.startRule(context, RuleType.Step);
      this.build(context, token);
      return 27;
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_0(context, token)) {
        this.endRule(context);
        this.startRule(context, RuleType.ScenarioDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 31;
      }
    }
    if (this.match_TagLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.startRule(context, RuleType.Tags);
      this.build(context, token);
      return 22;
    }
    if (this.match_ScenarioLine(context, token)) {
      this.endRule(context);
      this.startRule(context, RuleType.ScenarioDefinition);
      this.startRule(context, RuleType.Scenario);
      this.build(context, token);
      return 32;
    }
    if (this.match_RuleLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.build(context, token);
      return 23;
    }
    if (this.match_Other(context, token)) {
      this.startRule(context, RuleType.Description);
      this.build(context, token);
      return 26;
    }
    const expectedTokens = ["#EOF", "#Empty", "#Comment", "#StepLine", "#TagLine", "#ScenarioLine", "#RuleLine", "#Other"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 25;
  }
  // GherkinDocument:0>Feature:3>Rule:1>Background:1>DescriptionHelper:1>Description:0>__alt1:0>#Other:0
  matchTokenAt_26(token, context) {
    if (this.match_EOF(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.build(context, token);
      return 42;
    }
    if (this.match_Comment(context, token)) {
      this.build(context, token);
      return 26;
    }
    if (this.match_StepLine(context, token)) {
      this.endRule(context);
      this.startRule(context, RuleType.Step);
      this.build(context, token);
      return 27;
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_0(context, token)) {
        this.endRule(context);
        this.endRule(context);
        this.startRule(context, RuleType.ScenarioDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 31;
      }
    }
    if (this.match_TagLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.startRule(context, RuleType.Tags);
      this.build(context, token);
      return 22;
    }
    if (this.match_ScenarioLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.ScenarioDefinition);
      this.startRule(context, RuleType.Scenario);
      this.build(context, token);
      return 32;
    }
    if (this.match_RuleLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.build(context, token);
      return 23;
    }
    if (this.match_Other(context, token)) {
      this.build(context, token);
      return 26;
    }
    const expectedTokens = ["#EOF", "#Comment", "#StepLine", "#TagLine", "#ScenarioLine", "#RuleLine", "#Other"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 26;
  }
  // GherkinDocument:0>Feature:3>Rule:1>Background:2>Step:0>#StepLine:0
  matchTokenAt_27(token, context) {
    if (this.match_EOF(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.build(context, token);
      return 42;
    }
    if (this.match_TableRow(context, token)) {
      this.startRule(context, RuleType.DataTable);
      this.build(context, token);
      return 28;
    }
    if (this.match_DocStringSeparator(context, token)) {
      this.startRule(context, RuleType.DocString);
      this.build(context, token);
      return 46;
    }
    if (this.match_StepLine(context, token)) {
      this.endRule(context);
      this.startRule(context, RuleType.Step);
      this.build(context, token);
      return 27;
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_0(context, token)) {
        this.endRule(context);
        this.endRule(context);
        this.startRule(context, RuleType.ScenarioDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 31;
      }
    }
    if (this.match_TagLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.startRule(context, RuleType.Tags);
      this.build(context, token);
      return 22;
    }
    if (this.match_ScenarioLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.ScenarioDefinition);
      this.startRule(context, RuleType.Scenario);
      this.build(context, token);
      return 32;
    }
    if (this.match_RuleLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.build(context, token);
      return 23;
    }
    if (this.match_Comment(context, token)) {
      this.build(context, token);
      return 27;
    }
    if (this.match_Empty(context, token)) {
      this.build(context, token);
      return 27;
    }
    const expectedTokens = ["#EOF", "#TableRow", "#DocStringSeparator", "#StepLine", "#TagLine", "#ScenarioLine", "#RuleLine", "#Comment", "#Empty"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 27;
  }
  // GherkinDocument:0>Feature:3>Rule:1>Background:2>Step:1>StepArg:0>__alt0:0>DataTableAndMaybeDocString:0>DataTable:0>#TableRow:0
  matchTokenAt_28(token, context) {
    if (this.match_EOF(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.build(context, token);
      return 42;
    }
    if (this.match_TableRow(context, token)) {
      this.build(context, token);
      return 28;
    }
    if (this.match_DocStringSeparator(context, token)) {
      this.endRule(context);
      this.startRule(context, RuleType.DocString);
      this.build(context, token);
      return 29;
    }
    if (this.match_StepLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Step);
      this.build(context, token);
      return 27;
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_0(context, token)) {
        this.endRule(context);
        this.endRule(context);
        this.endRule(context);
        this.startRule(context, RuleType.ScenarioDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 31;
      }
    }
    if (this.match_TagLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.startRule(context, RuleType.Tags);
      this.build(context, token);
      return 22;
    }
    if (this.match_ScenarioLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.ScenarioDefinition);
      this.startRule(context, RuleType.Scenario);
      this.build(context, token);
      return 32;
    }
    if (this.match_RuleLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.build(context, token);
      return 23;
    }
    if (this.match_Comment(context, token)) {
      this.build(context, token);
      return 28;
    }
    if (this.match_Empty(context, token)) {
      this.build(context, token);
      return 28;
    }
    const expectedTokens = ["#EOF", "#TableRow", "#DocStringSeparator", "#StepLine", "#TagLine", "#ScenarioLine", "#RuleLine", "#Comment", "#Empty"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 28;
  }
  // GherkinDocument:0>Feature:3>Rule:1>Background:2>Step:1>StepArg:0>__alt0:0>DataTableAndMaybeDocString:1>DocString:0>#DocStringSeparator:0
  matchTokenAt_29(token, context) {
    if (this.match_DocStringSeparator(context, token)) {
      this.build(context, token);
      return 30;
    }
    if (this.match_Other(context, token)) {
      this.build(context, token);
      return 29;
    }
    const expectedTokens = ["#DocStringSeparator", "#Other"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 29;
  }
  // GherkinDocument:0>Feature:3>Rule:1>Background:2>Step:1>StepArg:0>__alt0:0>DataTableAndMaybeDocString:1>DocString:2>#DocStringSeparator:0
  matchTokenAt_30(token, context) {
    if (this.match_EOF(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.build(context, token);
      return 42;
    }
    if (this.match_StepLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Step);
      this.build(context, token);
      return 27;
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_0(context, token)) {
        this.endRule(context);
        this.endRule(context);
        this.endRule(context);
        this.startRule(context, RuleType.ScenarioDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 31;
      }
    }
    if (this.match_TagLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.startRule(context, RuleType.Tags);
      this.build(context, token);
      return 22;
    }
    if (this.match_ScenarioLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.ScenarioDefinition);
      this.startRule(context, RuleType.Scenario);
      this.build(context, token);
      return 32;
    }
    if (this.match_RuleLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.build(context, token);
      return 23;
    }
    if (this.match_Comment(context, token)) {
      this.build(context, token);
      return 30;
    }
    if (this.match_Empty(context, token)) {
      this.build(context, token);
      return 30;
    }
    const expectedTokens = ["#EOF", "#StepLine", "#TagLine", "#ScenarioLine", "#RuleLine", "#Comment", "#Empty"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 30;
  }
  // GherkinDocument:0>Feature:3>Rule:2>ScenarioDefinition:0>Tags:0>#TagLine:0
  matchTokenAt_31(token, context) {
    if (this.match_TagLine(context, token)) {
      this.build(context, token);
      return 31;
    }
    if (this.match_ScenarioLine(context, token)) {
      this.endRule(context);
      this.startRule(context, RuleType.Scenario);
      this.build(context, token);
      return 32;
    }
    if (this.match_Comment(context, token)) {
      this.build(context, token);
      return 31;
    }
    if (this.match_Empty(context, token)) {
      this.build(context, token);
      return 31;
    }
    const expectedTokens = ["#TagLine", "#ScenarioLine", "#Comment", "#Empty"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 31;
  }
  // GherkinDocument:0>Feature:3>Rule:2>ScenarioDefinition:1>Scenario:0>#ScenarioLine:0
  matchTokenAt_32(token, context) {
    if (this.match_EOF(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.build(context, token);
      return 42;
    }
    if (this.match_Empty(context, token)) {
      this.build(context, token);
      return 32;
    }
    if (this.match_Comment(context, token)) {
      this.startRule(context, RuleType.Description);
      this.build(context, token);
      return 33;
    }
    if (this.match_StepLine(context, token)) {
      this.startRule(context, RuleType.Step);
      this.build(context, token);
      return 34;
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_1(context, token)) {
        this.startRule(context, RuleType.ExamplesDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 38;
      }
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_0(context, token)) {
        this.endRule(context);
        this.endRule(context);
        this.startRule(context, RuleType.ScenarioDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 31;
      }
    }
    if (this.match_TagLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.startRule(context, RuleType.Tags);
      this.build(context, token);
      return 22;
    }
    if (this.match_ExamplesLine(context, token)) {
      this.startRule(context, RuleType.ExamplesDefinition);
      this.startRule(context, RuleType.Examples);
      this.build(context, token);
      return 39;
    }
    if (this.match_ScenarioLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.ScenarioDefinition);
      this.startRule(context, RuleType.Scenario);
      this.build(context, token);
      return 32;
    }
    if (this.match_RuleLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.build(context, token);
      return 23;
    }
    if (this.match_Other(context, token)) {
      this.startRule(context, RuleType.Description);
      this.build(context, token);
      return 33;
    }
    const expectedTokens = ["#EOF", "#Empty", "#Comment", "#StepLine", "#TagLine", "#ExamplesLine", "#ScenarioLine", "#RuleLine", "#Other"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 32;
  }
  // GherkinDocument:0>Feature:3>Rule:2>ScenarioDefinition:1>Scenario:1>DescriptionHelper:1>Description:0>__alt1:0>#Other:0
  matchTokenAt_33(token, context) {
    if (this.match_EOF(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.build(context, token);
      return 42;
    }
    if (this.match_Comment(context, token)) {
      this.build(context, token);
      return 33;
    }
    if (this.match_StepLine(context, token)) {
      this.endRule(context);
      this.startRule(context, RuleType.Step);
      this.build(context, token);
      return 34;
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_1(context, token)) {
        this.endRule(context);
        this.startRule(context, RuleType.ExamplesDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 38;
      }
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_0(context, token)) {
        this.endRule(context);
        this.endRule(context);
        this.endRule(context);
        this.startRule(context, RuleType.ScenarioDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 31;
      }
    }
    if (this.match_TagLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.startRule(context, RuleType.Tags);
      this.build(context, token);
      return 22;
    }
    if (this.match_ExamplesLine(context, token)) {
      this.endRule(context);
      this.startRule(context, RuleType.ExamplesDefinition);
      this.startRule(context, RuleType.Examples);
      this.build(context, token);
      return 39;
    }
    if (this.match_ScenarioLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.ScenarioDefinition);
      this.startRule(context, RuleType.Scenario);
      this.build(context, token);
      return 32;
    }
    if (this.match_RuleLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.build(context, token);
      return 23;
    }
    if (this.match_Other(context, token)) {
      this.build(context, token);
      return 33;
    }
    const expectedTokens = ["#EOF", "#Comment", "#StepLine", "#TagLine", "#ExamplesLine", "#ScenarioLine", "#RuleLine", "#Other"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 33;
  }
  // GherkinDocument:0>Feature:3>Rule:2>ScenarioDefinition:1>Scenario:2>Step:0>#StepLine:0
  matchTokenAt_34(token, context) {
    if (this.match_EOF(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.build(context, token);
      return 42;
    }
    if (this.match_TableRow(context, token)) {
      this.startRule(context, RuleType.DataTable);
      this.build(context, token);
      return 35;
    }
    if (this.match_DocStringSeparator(context, token)) {
      this.startRule(context, RuleType.DocString);
      this.build(context, token);
      return 43;
    }
    if (this.match_StepLine(context, token)) {
      this.endRule(context);
      this.startRule(context, RuleType.Step);
      this.build(context, token);
      return 34;
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_1(context, token)) {
        this.endRule(context);
        this.startRule(context, RuleType.ExamplesDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 38;
      }
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_0(context, token)) {
        this.endRule(context);
        this.endRule(context);
        this.endRule(context);
        this.startRule(context, RuleType.ScenarioDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 31;
      }
    }
    if (this.match_TagLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.startRule(context, RuleType.Tags);
      this.build(context, token);
      return 22;
    }
    if (this.match_ExamplesLine(context, token)) {
      this.endRule(context);
      this.startRule(context, RuleType.ExamplesDefinition);
      this.startRule(context, RuleType.Examples);
      this.build(context, token);
      return 39;
    }
    if (this.match_ScenarioLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.ScenarioDefinition);
      this.startRule(context, RuleType.Scenario);
      this.build(context, token);
      return 32;
    }
    if (this.match_RuleLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.build(context, token);
      return 23;
    }
    if (this.match_Comment(context, token)) {
      this.build(context, token);
      return 34;
    }
    if (this.match_Empty(context, token)) {
      this.build(context, token);
      return 34;
    }
    const expectedTokens = ["#EOF", "#TableRow", "#DocStringSeparator", "#StepLine", "#TagLine", "#ExamplesLine", "#ScenarioLine", "#RuleLine", "#Comment", "#Empty"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 34;
  }
  // GherkinDocument:0>Feature:3>Rule:2>ScenarioDefinition:1>Scenario:2>Step:1>StepArg:0>__alt0:0>DataTableAndMaybeDocString:0>DataTable:0>#TableRow:0
  matchTokenAt_35(token, context) {
    if (this.match_EOF(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.build(context, token);
      return 42;
    }
    if (this.match_TableRow(context, token)) {
      this.build(context, token);
      return 35;
    }
    if (this.match_DocStringSeparator(context, token)) {
      this.endRule(context);
      this.startRule(context, RuleType.DocString);
      this.build(context, token);
      return 36;
    }
    if (this.match_StepLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Step);
      this.build(context, token);
      return 34;
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_1(context, token)) {
        this.endRule(context);
        this.endRule(context);
        this.startRule(context, RuleType.ExamplesDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 38;
      }
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_0(context, token)) {
        this.endRule(context);
        this.endRule(context);
        this.endRule(context);
        this.endRule(context);
        this.startRule(context, RuleType.ScenarioDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 31;
      }
    }
    if (this.match_TagLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.startRule(context, RuleType.Tags);
      this.build(context, token);
      return 22;
    }
    if (this.match_ExamplesLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.ExamplesDefinition);
      this.startRule(context, RuleType.Examples);
      this.build(context, token);
      return 39;
    }
    if (this.match_ScenarioLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.ScenarioDefinition);
      this.startRule(context, RuleType.Scenario);
      this.build(context, token);
      return 32;
    }
    if (this.match_RuleLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.build(context, token);
      return 23;
    }
    if (this.match_Comment(context, token)) {
      this.build(context, token);
      return 35;
    }
    if (this.match_Empty(context, token)) {
      this.build(context, token);
      return 35;
    }
    const expectedTokens = ["#EOF", "#TableRow", "#DocStringSeparator", "#StepLine", "#TagLine", "#ExamplesLine", "#ScenarioLine", "#RuleLine", "#Comment", "#Empty"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 35;
  }
  // GherkinDocument:0>Feature:3>Rule:2>ScenarioDefinition:1>Scenario:2>Step:1>StepArg:0>__alt0:0>DataTableAndMaybeDocString:1>DocString:0>#DocStringSeparator:0
  matchTokenAt_36(token, context) {
    if (this.match_DocStringSeparator(context, token)) {
      this.build(context, token);
      return 37;
    }
    if (this.match_Other(context, token)) {
      this.build(context, token);
      return 36;
    }
    const expectedTokens = ["#DocStringSeparator", "#Other"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 36;
  }
  // GherkinDocument:0>Feature:3>Rule:2>ScenarioDefinition:1>Scenario:2>Step:1>StepArg:0>__alt0:0>DataTableAndMaybeDocString:1>DocString:2>#DocStringSeparator:0
  matchTokenAt_37(token, context) {
    if (this.match_EOF(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.build(context, token);
      return 42;
    }
    if (this.match_StepLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Step);
      this.build(context, token);
      return 34;
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_1(context, token)) {
        this.endRule(context);
        this.endRule(context);
        this.startRule(context, RuleType.ExamplesDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 38;
      }
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_0(context, token)) {
        this.endRule(context);
        this.endRule(context);
        this.endRule(context);
        this.endRule(context);
        this.startRule(context, RuleType.ScenarioDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 31;
      }
    }
    if (this.match_TagLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.startRule(context, RuleType.Tags);
      this.build(context, token);
      return 22;
    }
    if (this.match_ExamplesLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.ExamplesDefinition);
      this.startRule(context, RuleType.Examples);
      this.build(context, token);
      return 39;
    }
    if (this.match_ScenarioLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.ScenarioDefinition);
      this.startRule(context, RuleType.Scenario);
      this.build(context, token);
      return 32;
    }
    if (this.match_RuleLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.build(context, token);
      return 23;
    }
    if (this.match_Comment(context, token)) {
      this.build(context, token);
      return 37;
    }
    if (this.match_Empty(context, token)) {
      this.build(context, token);
      return 37;
    }
    const expectedTokens = ["#EOF", "#StepLine", "#TagLine", "#ExamplesLine", "#ScenarioLine", "#RuleLine", "#Comment", "#Empty"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 37;
  }
  // GherkinDocument:0>Feature:3>Rule:2>ScenarioDefinition:1>Scenario:3>ExamplesDefinition:0>Tags:0>#TagLine:0
  matchTokenAt_38(token, context) {
    if (this.match_TagLine(context, token)) {
      this.build(context, token);
      return 38;
    }
    if (this.match_ExamplesLine(context, token)) {
      this.endRule(context);
      this.startRule(context, RuleType.Examples);
      this.build(context, token);
      return 39;
    }
    if (this.match_Comment(context, token)) {
      this.build(context, token);
      return 38;
    }
    if (this.match_Empty(context, token)) {
      this.build(context, token);
      return 38;
    }
    const expectedTokens = ["#TagLine", "#ExamplesLine", "#Comment", "#Empty"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 38;
  }
  // GherkinDocument:0>Feature:3>Rule:2>ScenarioDefinition:1>Scenario:3>ExamplesDefinition:1>Examples:0>#ExamplesLine:0
  matchTokenAt_39(token, context) {
    if (this.match_EOF(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.build(context, token);
      return 42;
    }
    if (this.match_Empty(context, token)) {
      this.build(context, token);
      return 39;
    }
    if (this.match_Comment(context, token)) {
      this.startRule(context, RuleType.Description);
      this.build(context, token);
      return 40;
    }
    if (this.match_TableRow(context, token)) {
      this.startRule(context, RuleType.ExamplesTable);
      this.build(context, token);
      return 41;
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_1(context, token)) {
        this.endRule(context);
        this.endRule(context);
        this.startRule(context, RuleType.ExamplesDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 38;
      }
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_0(context, token)) {
        this.endRule(context);
        this.endRule(context);
        this.endRule(context);
        this.endRule(context);
        this.startRule(context, RuleType.ScenarioDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 31;
      }
    }
    if (this.match_TagLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.startRule(context, RuleType.Tags);
      this.build(context, token);
      return 22;
    }
    if (this.match_ExamplesLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.ExamplesDefinition);
      this.startRule(context, RuleType.Examples);
      this.build(context, token);
      return 39;
    }
    if (this.match_ScenarioLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.ScenarioDefinition);
      this.startRule(context, RuleType.Scenario);
      this.build(context, token);
      return 32;
    }
    if (this.match_RuleLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.build(context, token);
      return 23;
    }
    if (this.match_Other(context, token)) {
      this.startRule(context, RuleType.Description);
      this.build(context, token);
      return 40;
    }
    const expectedTokens = ["#EOF", "#Empty", "#Comment", "#TableRow", "#TagLine", "#ExamplesLine", "#ScenarioLine", "#RuleLine", "#Other"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 39;
  }
  // GherkinDocument:0>Feature:3>Rule:2>ScenarioDefinition:1>Scenario:3>ExamplesDefinition:1>Examples:1>DescriptionHelper:1>Description:0>__alt1:0>#Other:0
  matchTokenAt_40(token, context) {
    if (this.match_EOF(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.build(context, token);
      return 42;
    }
    if (this.match_Comment(context, token)) {
      this.build(context, token);
      return 40;
    }
    if (this.match_TableRow(context, token)) {
      this.endRule(context);
      this.startRule(context, RuleType.ExamplesTable);
      this.build(context, token);
      return 41;
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_1(context, token)) {
        this.endRule(context);
        this.endRule(context);
        this.endRule(context);
        this.startRule(context, RuleType.ExamplesDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 38;
      }
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_0(context, token)) {
        this.endRule(context);
        this.endRule(context);
        this.endRule(context);
        this.endRule(context);
        this.endRule(context);
        this.startRule(context, RuleType.ScenarioDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 31;
      }
    }
    if (this.match_TagLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.startRule(context, RuleType.Tags);
      this.build(context, token);
      return 22;
    }
    if (this.match_ExamplesLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.ExamplesDefinition);
      this.startRule(context, RuleType.Examples);
      this.build(context, token);
      return 39;
    }
    if (this.match_ScenarioLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.ScenarioDefinition);
      this.startRule(context, RuleType.Scenario);
      this.build(context, token);
      return 32;
    }
    if (this.match_RuleLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.build(context, token);
      return 23;
    }
    if (this.match_Other(context, token)) {
      this.build(context, token);
      return 40;
    }
    const expectedTokens = ["#EOF", "#Comment", "#TableRow", "#TagLine", "#ExamplesLine", "#ScenarioLine", "#RuleLine", "#Other"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 40;
  }
  // GherkinDocument:0>Feature:3>Rule:2>ScenarioDefinition:1>Scenario:3>ExamplesDefinition:1>Examples:2>ExamplesTable:0>#TableRow:0
  matchTokenAt_41(token, context) {
    if (this.match_EOF(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.build(context, token);
      return 42;
    }
    if (this.match_TableRow(context, token)) {
      this.build(context, token);
      return 41;
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_1(context, token)) {
        this.endRule(context);
        this.endRule(context);
        this.endRule(context);
        this.startRule(context, RuleType.ExamplesDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 38;
      }
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_0(context, token)) {
        this.endRule(context);
        this.endRule(context);
        this.endRule(context);
        this.endRule(context);
        this.endRule(context);
        this.startRule(context, RuleType.ScenarioDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 31;
      }
    }
    if (this.match_TagLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.startRule(context, RuleType.Tags);
      this.build(context, token);
      return 22;
    }
    if (this.match_ExamplesLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.ExamplesDefinition);
      this.startRule(context, RuleType.Examples);
      this.build(context, token);
      return 39;
    }
    if (this.match_ScenarioLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.ScenarioDefinition);
      this.startRule(context, RuleType.Scenario);
      this.build(context, token);
      return 32;
    }
    if (this.match_RuleLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.build(context, token);
      return 23;
    }
    if (this.match_Comment(context, token)) {
      this.build(context, token);
      return 41;
    }
    if (this.match_Empty(context, token)) {
      this.build(context, token);
      return 41;
    }
    const expectedTokens = ["#EOF", "#TableRow", "#TagLine", "#ExamplesLine", "#ScenarioLine", "#RuleLine", "#Comment", "#Empty"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 41;
  }
  // GherkinDocument:0>Feature:3>Rule:2>ScenarioDefinition:1>Scenario:2>Step:1>StepArg:0>__alt0:1>DocStringAndMaybeDataTable:0>DocString:0>#DocStringSeparator:0
  matchTokenAt_43(token, context) {
    if (this.match_DocStringSeparator(context, token)) {
      this.build(context, token);
      return 44;
    }
    if (this.match_Other(context, token)) {
      this.build(context, token);
      return 43;
    }
    const expectedTokens = ["#DocStringSeparator", "#Other"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 43;
  }
  // GherkinDocument:0>Feature:3>Rule:2>ScenarioDefinition:1>Scenario:2>Step:1>StepArg:0>__alt0:1>DocStringAndMaybeDataTable:0>DocString:2>#DocStringSeparator:0
  matchTokenAt_44(token, context) {
    if (this.match_EOF(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.build(context, token);
      return 42;
    }
    if (this.match_TableRow(context, token)) {
      this.endRule(context);
      this.startRule(context, RuleType.DataTable);
      this.build(context, token);
      return 45;
    }
    if (this.match_StepLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Step);
      this.build(context, token);
      return 34;
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_1(context, token)) {
        this.endRule(context);
        this.endRule(context);
        this.startRule(context, RuleType.ExamplesDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 38;
      }
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_0(context, token)) {
        this.endRule(context);
        this.endRule(context);
        this.endRule(context);
        this.endRule(context);
        this.startRule(context, RuleType.ScenarioDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 31;
      }
    }
    if (this.match_TagLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.startRule(context, RuleType.Tags);
      this.build(context, token);
      return 22;
    }
    if (this.match_ExamplesLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.ExamplesDefinition);
      this.startRule(context, RuleType.Examples);
      this.build(context, token);
      return 39;
    }
    if (this.match_ScenarioLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.ScenarioDefinition);
      this.startRule(context, RuleType.Scenario);
      this.build(context, token);
      return 32;
    }
    if (this.match_RuleLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.build(context, token);
      return 23;
    }
    if (this.match_Comment(context, token)) {
      this.build(context, token);
      return 44;
    }
    if (this.match_Empty(context, token)) {
      this.build(context, token);
      return 44;
    }
    const expectedTokens = ["#EOF", "#TableRow", "#StepLine", "#TagLine", "#ExamplesLine", "#ScenarioLine", "#RuleLine", "#Comment", "#Empty"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 44;
  }
  // GherkinDocument:0>Feature:3>Rule:2>ScenarioDefinition:1>Scenario:2>Step:1>StepArg:0>__alt0:1>DocStringAndMaybeDataTable:1>DataTable:0>#TableRow:0
  matchTokenAt_45(token, context) {
    if (this.match_EOF(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.build(context, token);
      return 42;
    }
    if (this.match_TableRow(context, token)) {
      this.build(context, token);
      return 45;
    }
    if (this.match_StepLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Step);
      this.build(context, token);
      return 34;
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_1(context, token)) {
        this.endRule(context);
        this.endRule(context);
        this.startRule(context, RuleType.ExamplesDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 38;
      }
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_0(context, token)) {
        this.endRule(context);
        this.endRule(context);
        this.endRule(context);
        this.endRule(context);
        this.startRule(context, RuleType.ScenarioDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 31;
      }
    }
    if (this.match_TagLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.startRule(context, RuleType.Tags);
      this.build(context, token);
      return 22;
    }
    if (this.match_ExamplesLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.ExamplesDefinition);
      this.startRule(context, RuleType.Examples);
      this.build(context, token);
      return 39;
    }
    if (this.match_ScenarioLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.ScenarioDefinition);
      this.startRule(context, RuleType.Scenario);
      this.build(context, token);
      return 32;
    }
    if (this.match_RuleLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.build(context, token);
      return 23;
    }
    if (this.match_Comment(context, token)) {
      this.build(context, token);
      return 45;
    }
    if (this.match_Empty(context, token)) {
      this.build(context, token);
      return 45;
    }
    const expectedTokens = ["#EOF", "#TableRow", "#StepLine", "#TagLine", "#ExamplesLine", "#ScenarioLine", "#RuleLine", "#Comment", "#Empty"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 45;
  }
  // GherkinDocument:0>Feature:3>Rule:1>Background:2>Step:1>StepArg:0>__alt0:1>DocStringAndMaybeDataTable:0>DocString:0>#DocStringSeparator:0
  matchTokenAt_46(token, context) {
    if (this.match_DocStringSeparator(context, token)) {
      this.build(context, token);
      return 47;
    }
    if (this.match_Other(context, token)) {
      this.build(context, token);
      return 46;
    }
    const expectedTokens = ["#DocStringSeparator", "#Other"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 46;
  }
  // GherkinDocument:0>Feature:3>Rule:1>Background:2>Step:1>StepArg:0>__alt0:1>DocStringAndMaybeDataTable:0>DocString:2>#DocStringSeparator:0
  matchTokenAt_47(token, context) {
    if (this.match_EOF(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.build(context, token);
      return 42;
    }
    if (this.match_TableRow(context, token)) {
      this.endRule(context);
      this.startRule(context, RuleType.DataTable);
      this.build(context, token);
      return 48;
    }
    if (this.match_StepLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Step);
      this.build(context, token);
      return 27;
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_0(context, token)) {
        this.endRule(context);
        this.endRule(context);
        this.endRule(context);
        this.startRule(context, RuleType.ScenarioDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 31;
      }
    }
    if (this.match_TagLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.startRule(context, RuleType.Tags);
      this.build(context, token);
      return 22;
    }
    if (this.match_ScenarioLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.ScenarioDefinition);
      this.startRule(context, RuleType.Scenario);
      this.build(context, token);
      return 32;
    }
    if (this.match_RuleLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.build(context, token);
      return 23;
    }
    if (this.match_Comment(context, token)) {
      this.build(context, token);
      return 47;
    }
    if (this.match_Empty(context, token)) {
      this.build(context, token);
      return 47;
    }
    const expectedTokens = ["#EOF", "#TableRow", "#StepLine", "#TagLine", "#ScenarioLine", "#RuleLine", "#Comment", "#Empty"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 47;
  }
  // GherkinDocument:0>Feature:3>Rule:1>Background:2>Step:1>StepArg:0>__alt0:1>DocStringAndMaybeDataTable:1>DataTable:0>#TableRow:0
  matchTokenAt_48(token, context) {
    if (this.match_EOF(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.build(context, token);
      return 42;
    }
    if (this.match_TableRow(context, token)) {
      this.build(context, token);
      return 48;
    }
    if (this.match_StepLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Step);
      this.build(context, token);
      return 27;
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_0(context, token)) {
        this.endRule(context);
        this.endRule(context);
        this.endRule(context);
        this.startRule(context, RuleType.ScenarioDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 31;
      }
    }
    if (this.match_TagLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.startRule(context, RuleType.Tags);
      this.build(context, token);
      return 22;
    }
    if (this.match_ScenarioLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.ScenarioDefinition);
      this.startRule(context, RuleType.Scenario);
      this.build(context, token);
      return 32;
    }
    if (this.match_RuleLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.build(context, token);
      return 23;
    }
    if (this.match_Comment(context, token)) {
      this.build(context, token);
      return 48;
    }
    if (this.match_Empty(context, token)) {
      this.build(context, token);
      return 48;
    }
    const expectedTokens = ["#EOF", "#TableRow", "#StepLine", "#TagLine", "#ScenarioLine", "#RuleLine", "#Comment", "#Empty"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 48;
  }
  // GherkinDocument:0>Feature:2>ScenarioDefinition:1>Scenario:2>Step:1>StepArg:0>__alt0:1>DocStringAndMaybeDataTable:0>DocString:0>#DocStringSeparator:0
  matchTokenAt_49(token, context) {
    if (this.match_DocStringSeparator(context, token)) {
      this.build(context, token);
      return 50;
    }
    if (this.match_Other(context, token)) {
      this.build(context, token);
      return 49;
    }
    const expectedTokens = ["#DocStringSeparator", "#Other"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 49;
  }
  // GherkinDocument:0>Feature:2>ScenarioDefinition:1>Scenario:2>Step:1>StepArg:0>__alt0:1>DocStringAndMaybeDataTable:0>DocString:2>#DocStringSeparator:0
  matchTokenAt_50(token, context) {
    if (this.match_EOF(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.build(context, token);
      return 42;
    }
    if (this.match_TableRow(context, token)) {
      this.endRule(context);
      this.startRule(context, RuleType.DataTable);
      this.build(context, token);
      return 51;
    }
    if (this.match_StepLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Step);
      this.build(context, token);
      return 14;
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_1(context, token)) {
        this.endRule(context);
        this.endRule(context);
        this.startRule(context, RuleType.ExamplesDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 18;
      }
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_0(context, token)) {
        this.endRule(context);
        this.endRule(context);
        this.endRule(context);
        this.endRule(context);
        this.startRule(context, RuleType.ScenarioDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 11;
      }
    }
    if (this.match_TagLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.startRule(context, RuleType.Tags);
      this.build(context, token);
      return 22;
    }
    if (this.match_ExamplesLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.ExamplesDefinition);
      this.startRule(context, RuleType.Examples);
      this.build(context, token);
      return 19;
    }
    if (this.match_ScenarioLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.ScenarioDefinition);
      this.startRule(context, RuleType.Scenario);
      this.build(context, token);
      return 12;
    }
    if (this.match_RuleLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.build(context, token);
      return 23;
    }
    if (this.match_Comment(context, token)) {
      this.build(context, token);
      return 50;
    }
    if (this.match_Empty(context, token)) {
      this.build(context, token);
      return 50;
    }
    const expectedTokens = ["#EOF", "#TableRow", "#StepLine", "#TagLine", "#ExamplesLine", "#ScenarioLine", "#RuleLine", "#Comment", "#Empty"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 50;
  }
  // GherkinDocument:0>Feature:2>ScenarioDefinition:1>Scenario:2>Step:1>StepArg:0>__alt0:1>DocStringAndMaybeDataTable:1>DataTable:0>#TableRow:0
  matchTokenAt_51(token, context) {
    if (this.match_EOF(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.build(context, token);
      return 42;
    }
    if (this.match_TableRow(context, token)) {
      this.build(context, token);
      return 51;
    }
    if (this.match_StepLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Step);
      this.build(context, token);
      return 14;
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_1(context, token)) {
        this.endRule(context);
        this.endRule(context);
        this.startRule(context, RuleType.ExamplesDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 18;
      }
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_0(context, token)) {
        this.endRule(context);
        this.endRule(context);
        this.endRule(context);
        this.endRule(context);
        this.startRule(context, RuleType.ScenarioDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 11;
      }
    }
    if (this.match_TagLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.startRule(context, RuleType.Tags);
      this.build(context, token);
      return 22;
    }
    if (this.match_ExamplesLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.ExamplesDefinition);
      this.startRule(context, RuleType.Examples);
      this.build(context, token);
      return 19;
    }
    if (this.match_ScenarioLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.ScenarioDefinition);
      this.startRule(context, RuleType.Scenario);
      this.build(context, token);
      return 12;
    }
    if (this.match_RuleLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.build(context, token);
      return 23;
    }
    if (this.match_Comment(context, token)) {
      this.build(context, token);
      return 51;
    }
    if (this.match_Empty(context, token)) {
      this.build(context, token);
      return 51;
    }
    const expectedTokens = ["#EOF", "#TableRow", "#StepLine", "#TagLine", "#ExamplesLine", "#ScenarioLine", "#RuleLine", "#Comment", "#Empty"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 51;
  }
  // GherkinDocument:0>Feature:1>Background:2>Step:1>StepArg:0>__alt0:1>DocStringAndMaybeDataTable:0>DocString:0>#DocStringSeparator:0
  matchTokenAt_52(token, context) {
    if (this.match_DocStringSeparator(context, token)) {
      this.build(context, token);
      return 53;
    }
    if (this.match_Other(context, token)) {
      this.build(context, token);
      return 52;
    }
    const expectedTokens = ["#DocStringSeparator", "#Other"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 52;
  }
  // GherkinDocument:0>Feature:1>Background:2>Step:1>StepArg:0>__alt0:1>DocStringAndMaybeDataTable:0>DocString:2>#DocStringSeparator:0
  matchTokenAt_53(token, context) {
    if (this.match_EOF(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.build(context, token);
      return 42;
    }
    if (this.match_TableRow(context, token)) {
      this.endRule(context);
      this.startRule(context, RuleType.DataTable);
      this.build(context, token);
      return 54;
    }
    if (this.match_StepLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Step);
      this.build(context, token);
      return 7;
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_0(context, token)) {
        this.endRule(context);
        this.endRule(context);
        this.endRule(context);
        this.startRule(context, RuleType.ScenarioDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 11;
      }
    }
    if (this.match_TagLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.startRule(context, RuleType.Tags);
      this.build(context, token);
      return 22;
    }
    if (this.match_ScenarioLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.ScenarioDefinition);
      this.startRule(context, RuleType.Scenario);
      this.build(context, token);
      return 12;
    }
    if (this.match_RuleLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.build(context, token);
      return 23;
    }
    if (this.match_Comment(context, token)) {
      this.build(context, token);
      return 53;
    }
    if (this.match_Empty(context, token)) {
      this.build(context, token);
      return 53;
    }
    const expectedTokens = ["#EOF", "#TableRow", "#StepLine", "#TagLine", "#ScenarioLine", "#RuleLine", "#Comment", "#Empty"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 53;
  }
  // GherkinDocument:0>Feature:1>Background:2>Step:1>StepArg:0>__alt0:1>DocStringAndMaybeDataTable:1>DataTable:0>#TableRow:0
  matchTokenAt_54(token, context) {
    if (this.match_EOF(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.build(context, token);
      return 42;
    }
    if (this.match_TableRow(context, token)) {
      this.build(context, token);
      return 54;
    }
    if (this.match_StepLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Step);
      this.build(context, token);
      return 7;
    }
    if (this.match_TagLine(context, token)) {
      if (this.lookahead_0(context, token)) {
        this.endRule(context);
        this.endRule(context);
        this.endRule(context);
        this.startRule(context, RuleType.ScenarioDefinition);
        this.startRule(context, RuleType.Tags);
        this.build(context, token);
        return 11;
      }
    }
    if (this.match_TagLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.startRule(context, RuleType.Tags);
      this.build(context, token);
      return 22;
    }
    if (this.match_ScenarioLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.ScenarioDefinition);
      this.startRule(context, RuleType.Scenario);
      this.build(context, token);
      return 12;
    }
    if (this.match_RuleLine(context, token)) {
      this.endRule(context);
      this.endRule(context);
      this.endRule(context);
      this.startRule(context, RuleType.Rule);
      this.startRule(context, RuleType.RuleHeader);
      this.build(context, token);
      return 23;
    }
    if (this.match_Comment(context, token)) {
      this.build(context, token);
      return 54;
    }
    if (this.match_Empty(context, token)) {
      this.build(context, token);
      return 54;
    }
    const expectedTokens = ["#EOF", "#TableRow", "#StepLine", "#TagLine", "#ScenarioLine", "#RuleLine", "#Comment", "#Empty"];
    const error = token.isEof ? UnexpectedEOFException.create(token, expectedTokens) : UnexpectedTokenException.create(token, expectedTokens);
    if (this.stopAtFirstError)
      throw error;
    this.addError(context, error);
    return 54;
  }
  match_EOF(context, token) {
    return this.handleExternalError(context, false, () => this.tokenMatcher.match_EOF(token));
  }
  match_Empty(context, token) {
    if (token.isEof)
      return false;
    return this.handleExternalError(context, false, () => this.tokenMatcher.match_Empty(token));
  }
  match_Comment(context, token) {
    if (token.isEof)
      return false;
    return this.handleExternalError(context, false, () => this.tokenMatcher.match_Comment(token));
  }
  match_TagLine(context, token) {
    if (token.isEof)
      return false;
    return this.handleExternalError(context, false, () => this.tokenMatcher.match_TagLine(token));
  }
  match_FeatureLine(context, token) {
    if (token.isEof)
      return false;
    return this.handleExternalError(context, false, () => this.tokenMatcher.match_FeatureLine(token));
  }
  match_RuleLine(context, token) {
    if (token.isEof)
      return false;
    return this.handleExternalError(context, false, () => this.tokenMatcher.match_RuleLine(token));
  }
  match_BackgroundLine(context, token) {
    if (token.isEof)
      return false;
    return this.handleExternalError(context, false, () => this.tokenMatcher.match_BackgroundLine(token));
  }
  match_ScenarioLine(context, token) {
    if (token.isEof)
      return false;
    return this.handleExternalError(context, false, () => this.tokenMatcher.match_ScenarioLine(token));
  }
  match_ExamplesLine(context, token) {
    if (token.isEof)
      return false;
    return this.handleExternalError(context, false, () => this.tokenMatcher.match_ExamplesLine(token));
  }
  match_StepLine(context, token) {
    if (token.isEof)
      return false;
    return this.handleExternalError(context, false, () => this.tokenMatcher.match_StepLine(token));
  }
  match_DocStringSeparator(context, token) {
    if (token.isEof)
      return false;
    return this.handleExternalError(context, false, () => this.tokenMatcher.match_DocStringSeparator(token));
  }
  match_TableRow(context, token) {
    if (token.isEof)
      return false;
    return this.handleExternalError(context, false, () => this.tokenMatcher.match_TableRow(token));
  }
  match_Language(context, token) {
    if (token.isEof)
      return false;
    return this.handleExternalError(context, false, () => this.tokenMatcher.match_Language(token));
  }
  match_Other(context, token) {
    if (token.isEof)
      return false;
    return this.handleExternalError(context, false, () => this.tokenMatcher.match_Other(token));
  }
  lookahead_0(context, currentToken) {
    let token;
    const queue = [];
    let match = false;
    do {
      token = this.readToken(this.context);
      queue.push(token);
      if (this.match_ScenarioLine(context, token)) {
        match = true;
        break;
      }
    } while (this.match_Empty(context, token) || this.match_Comment(context, token) || this.match_TagLine(context, token));
    context.tokenQueue = context.tokenQueue.concat(queue);
    return match;
  }
  lookahead_1(context, currentToken) {
    let token;
    const queue = [];
    let match = false;
    do {
      token = this.readToken(this.context);
      queue.push(token);
      if (this.match_ExamplesLine(context, token)) {
        match = true;
        break;
      }
    } while (this.match_Empty(context, token) || this.match_Comment(context, token) || this.match_TagLine(context, token));
    context.tokenQueue = context.tokenQueue.concat(queue);
    return match;
  }
};

// node_modules/@cucumber/gherkin/dist/AstBuilder.js
var AstBuilder = class {
  stack;
  comments;
  newId;
  constructor(newId) {
    this.newId = newId;
    if (!newId) {
      throw new Error("No newId");
    }
    this.reset();
  }
  reset() {
    this.stack = [new AstNode(RuleType.None)];
    this.comments = [];
  }
  startRule(ruleType) {
    this.stack.push(new AstNode(ruleType));
  }
  endRule() {
    const node = this.stack.pop();
    const transformedNode = this.transformNode(node);
    this.currentNode().add(node.ruleType, transformedNode);
  }
  build(token) {
    if (token.matchedType === TokenType.Comment) {
      this.comments.push({
        location: this.getLocation(token),
        text: token.matchedText
      });
    } else {
      this.currentNode().add(token.matchedType, token);
    }
  }
  getResult() {
    return this.currentNode().getSingle(RuleType.GherkinDocument);
  }
  currentNode() {
    return this.stack[this.stack.length - 1];
  }
  getLocation(token, column) {
    return !column ? token.location : { line: token.location.line, column };
  }
  getTags(node) {
    const tags = [];
    const tagsNode = node.getSingle(RuleType.Tags);
    if (!tagsNode) {
      return tags;
    }
    const tokens = tagsNode.getTokens(TokenType.TagLine);
    for (const token of tokens) {
      for (const tagItem of token.matchedItems) {
        tags.push({
          location: this.getLocation(token, tagItem.column),
          name: tagItem.text,
          id: this.newId()
        });
      }
    }
    return tags;
  }
  getCells(tableRowToken) {
    return tableRowToken.matchedItems.map((cellItem) => ({
      location: this.getLocation(tableRowToken, cellItem.column),
      value: cellItem.text
    }));
  }
  getDescription(node) {
    return node.getSingle(RuleType.Description) || "";
  }
  getSteps(node) {
    return node.getItems(RuleType.Step);
  }
  getTableRows(node) {
    const rows = node.getTokens(TokenType.TableRow).map((token) => ({
      id: this.newId(),
      location: this.getLocation(token),
      cells: this.getCells(token)
    }));
    this.ensureCellCount(rows);
    return rows.length === 0 ? [] : rows;
  }
  ensureCellCount(rows) {
    if (rows.length === 0) {
      return;
    }
    const cellCount = rows[0].cells.length;
    rows.forEach((row) => {
      if (row.cells.length !== cellCount) {
        throw AstBuilderException.create("inconsistent cell count within the table", row.location);
      }
    });
  }
  transformNode(node) {
    switch (node.ruleType) {
      case RuleType.Step: {
        const stepLine = node.getToken(TokenType.StepLine);
        const dataTable = node.getSingle(RuleType.DataTable);
        const docString = node.getSingle(RuleType.DocString);
        const location = this.getLocation(stepLine);
        const step = {
          id: this.newId(),
          location,
          keyword: stepLine.matchedKeyword,
          keywordType: stepLine.matchedKeywordType,
          text: stepLine.matchedText,
          dataTable,
          docString
        };
        return step;
      }
      case RuleType.DocString: {
        const separatorToken = node.getTokens(TokenType.DocStringSeparator)[0];
        const mediaType = separatorToken.matchedText.length > 0 ? separatorToken.matchedText : void 0;
        const lineTokens = node.getTokens(TokenType.Other);
        const content = lineTokens.map((t) => t.matchedText).join("\n");
        const result = {
          location: this.getLocation(separatorToken),
          content,
          delimiter: separatorToken.matchedKeyword
        };
        if (mediaType) {
          result.mediaType = mediaType;
        }
        return result;
      }
      case RuleType.DataTable: {
        const rows = this.getTableRows(node);
        const dataTable = {
          location: rows[0].location,
          rows
        };
        return dataTable;
      }
      case RuleType.Background: {
        const backgroundLine = node.getToken(TokenType.BackgroundLine);
        const description = this.getDescription(node);
        const steps = this.getSteps(node);
        const background = {
          id: this.newId(),
          location: this.getLocation(backgroundLine),
          keyword: backgroundLine.matchedKeyword,
          name: backgroundLine.matchedText,
          description,
          steps
        };
        return background;
      }
      case RuleType.ScenarioDefinition: {
        const tags = this.getTags(node);
        const scenarioNode = node.getSingle(RuleType.Scenario);
        const scenarioLine = scenarioNode.getToken(TokenType.ScenarioLine);
        const description = this.getDescription(scenarioNode);
        const steps = this.getSteps(scenarioNode);
        const examples = scenarioNode.getItems(RuleType.ExamplesDefinition);
        const scenario = {
          id: this.newId(),
          tags,
          location: this.getLocation(scenarioLine),
          keyword: scenarioLine.matchedKeyword,
          name: scenarioLine.matchedText,
          description,
          steps,
          examples
        };
        return scenario;
      }
      case RuleType.ExamplesDefinition: {
        const tags = this.getTags(node);
        const examplesNode = node.getSingle(RuleType.Examples);
        const examplesLine = examplesNode.getToken(TokenType.ExamplesLine);
        const description = this.getDescription(examplesNode);
        const examplesTable = examplesNode.getSingle(RuleType.ExamplesTable);
        const examples = {
          id: this.newId(),
          tags,
          location: this.getLocation(examplesLine),
          keyword: examplesLine.matchedKeyword,
          name: examplesLine.matchedText,
          description,
          tableHeader: examplesTable ? examplesTable[0] : void 0,
          tableBody: examplesTable ? examplesTable.slice(1) : []
        };
        return examples;
      }
      case RuleType.ExamplesTable: {
        return this.getTableRows(node);
      }
      case RuleType.Description: {
        let lineTokens = node.getTokens(TokenType.Other);
        let end = lineTokens.length;
        while (end > 0 && lineTokens[end - 1].line.trimmedLineText === "") {
          end--;
        }
        lineTokens = lineTokens.slice(0, end);
        return lineTokens.map((token) => token.matchedText).join("\n");
      }
      case RuleType.Feature: {
        const header = node.getSingle(RuleType.FeatureHeader);
        if (!header) {
          return null;
        }
        const tags = this.getTags(header);
        const featureLine = header.getToken(TokenType.FeatureLine);
        if (!featureLine) {
          return null;
        }
        const children = [];
        const background = node.getSingle(RuleType.Background);
        if (background) {
          children.push({
            background
          });
        }
        for (const scenario of node.getItems(RuleType.ScenarioDefinition)) {
          children.push({
            scenario
          });
        }
        for (const rule of node.getItems(RuleType.Rule)) {
          children.push({
            rule
          });
        }
        const description = this.getDescription(header);
        const language = featureLine.matchedGherkinDialect;
        const feature = {
          tags,
          location: this.getLocation(featureLine),
          language,
          keyword: featureLine.matchedKeyword,
          name: featureLine.matchedText,
          description,
          children
        };
        return feature;
      }
      case RuleType.Rule: {
        const header = node.getSingle(RuleType.RuleHeader);
        if (!header) {
          return null;
        }
        const ruleLine = header.getToken(TokenType.RuleLine);
        if (!ruleLine) {
          return null;
        }
        const tags = this.getTags(header);
        const children = [];
        const background = node.getSingle(RuleType.Background);
        if (background) {
          children.push({
            background
          });
        }
        for (const scenario of node.getItems(RuleType.ScenarioDefinition)) {
          children.push({
            scenario
          });
        }
        const description = this.getDescription(header);
        const rule = {
          id: this.newId(),
          location: this.getLocation(ruleLine),
          keyword: ruleLine.matchedKeyword,
          name: ruleLine.matchedText,
          description,
          children,
          tags
        };
        return rule;
      }
      case RuleType.GherkinDocument: {
        const feature = node.getSingle(RuleType.Feature);
        const gherkinDocument = {
          feature,
          comments: this.comments
        };
        return gherkinDocument;
      }
      default:
        return node;
    }
  }
};

// node_modules/@cucumber/messages/dist/messages.js
var AttachmentContentEncoding;
(function(AttachmentContentEncoding2) {
  AttachmentContentEncoding2["IDENTITY"] = "IDENTITY";
  AttachmentContentEncoding2["BASE64"] = "BASE64";
})(AttachmentContentEncoding || (AttachmentContentEncoding = {}));
var HookType;
(function(HookType2) {
  HookType2["BEFORE_TEST_RUN"] = "BEFORE_TEST_RUN";
  HookType2["AFTER_TEST_RUN"] = "AFTER_TEST_RUN";
  HookType2["BEFORE_TEST_CASE"] = "BEFORE_TEST_CASE";
  HookType2["AFTER_TEST_CASE"] = "AFTER_TEST_CASE";
  HookType2["BEFORE_TEST_STEP"] = "BEFORE_TEST_STEP";
  HookType2["AFTER_TEST_STEP"] = "AFTER_TEST_STEP";
})(HookType || (HookType = {}));
var PickleStepType;
(function(PickleStepType2) {
  PickleStepType2["UNKNOWN"] = "Unknown";
  PickleStepType2["CONTEXT"] = "Context";
  PickleStepType2["ACTION"] = "Action";
  PickleStepType2["OUTCOME"] = "Outcome";
})(PickleStepType || (PickleStepType = {}));
var SourceMediaType;
(function(SourceMediaType2) {
  SourceMediaType2["TEXT_X_CUCUMBER_GHERKIN_PLAIN"] = "text/x.cucumber.gherkin+plain";
  SourceMediaType2["TEXT_X_CUCUMBER_GHERKIN_MARKDOWN"] = "text/x.cucumber.gherkin+markdown";
})(SourceMediaType || (SourceMediaType = {}));
var StepDefinitionPatternType;
(function(StepDefinitionPatternType2) {
  StepDefinitionPatternType2["CUCUMBER_EXPRESSION"] = "CUCUMBER_EXPRESSION";
  StepDefinitionPatternType2["REGULAR_EXPRESSION"] = "REGULAR_EXPRESSION";
})(StepDefinitionPatternType || (StepDefinitionPatternType = {}));
var StepKeywordType;
(function(StepKeywordType2) {
  StepKeywordType2["UNKNOWN"] = "Unknown";
  StepKeywordType2["CONTEXT"] = "Context";
  StepKeywordType2["ACTION"] = "Action";
  StepKeywordType2["OUTCOME"] = "Outcome";
  StepKeywordType2["CONJUNCTION"] = "Conjunction";
})(StepKeywordType || (StepKeywordType = {}));
var TestStepResultStatus;
(function(TestStepResultStatus2) {
  TestStepResultStatus2["UNKNOWN"] = "UNKNOWN";
  TestStepResultStatus2["PASSED"] = "PASSED";
  TestStepResultStatus2["SKIPPED"] = "SKIPPED";
  TestStepResultStatus2["PENDING"] = "PENDING";
  TestStepResultStatus2["UNDEFINED"] = "UNDEFINED";
  TestStepResultStatus2["AMBIGUOUS"] = "AMBIGUOUS";
  TestStepResultStatus2["FAILED"] = "FAILED";
})(TestStepResultStatus || (TestStepResultStatus = {}));

// node_modules/@cucumber/messages/dist/IdGenerator.js
var IdGenerator_exports = {};
__export(IdGenerator_exports, {
  incrementing: () => incrementing,
  uuid: () => uuid
});
function uuid() {
  return () => crypto.randomUUID();
}
function incrementing() {
  let next = 0;
  return () => (next++).toString();
}

// node_modules/@cucumber/gherkin/dist/compareStepKeywords.js
function compareStepKeywords(a, b) {
  return b.length - a.length;
}

// node_modules/@cucumber/gherkin/dist/gherkin-languages.json
var gherkin_languages_default = {
  af: {
    and: [
      "* ",
      "En "
    ],
    background: [
      "Agtergrond"
    ],
    but: [
      "* ",
      "Maar "
    ],
    examples: [
      "Voorbeelde"
    ],
    feature: [
      "Funksie",
      "Besigheid Behoefte",
      "Vermoë"
    ],
    given: [
      "* ",
      "Gegewe "
    ],
    name: "Afrikaans",
    native: "Afrikaans",
    rule: [
      "Reël",
      "Reel"
    ],
    scenario: [
      "Voorbeeld",
      "Situasie"
    ],
    scenarioOutline: [
      "Situasie Uiteensetting"
    ],
    then: [
      "* ",
      "Dan "
    ],
    when: [
      "* ",
      "Wanneer "
    ]
  },
  am: {
    and: [
      "* ",
      "Եվ "
    ],
    background: [
      "Կոնտեքստ"
    ],
    but: [
      "* ",
      "Բայց "
    ],
    examples: [
      "Օրինակներ"
    ],
    feature: [
      "Ֆունկցիոնալություն",
      "Հատկություն"
    ],
    given: [
      "* ",
      "Դիցուք "
    ],
    name: "Armenian",
    native: "հայերեն",
    rule: [
      "Rule"
    ],
    scenario: [
      "Օրինակ",
      "Սցենար"
    ],
    scenarioOutline: [
      "Սցենարի կառուցվացքը"
    ],
    then: [
      "* ",
      "Ապա "
    ],
    when: [
      "* ",
      "Եթե ",
      "Երբ "
    ]
  },
  an: {
    and: [
      "* ",
      "Y ",
      "E "
    ],
    background: [
      "Antecedents"
    ],
    but: [
      "* ",
      "Pero "
    ],
    examples: [
      "Eixemplos"
    ],
    feature: [
      "Caracteristica"
    ],
    given: [
      "* ",
      "Dau ",
      "Dada ",
      "Daus ",
      "Dadas "
    ],
    name: "Aragonese",
    native: "Aragonés",
    rule: [
      "Rule"
    ],
    scenario: [
      "Eixemplo",
      "Caso"
    ],
    scenarioOutline: [
      "Esquema del caso"
    ],
    then: [
      "* ",
      "Alavez ",
      "Allora ",
      "Antonces "
    ],
    when: [
      "* ",
      "Cuan "
    ]
  },
  ar: {
    and: [
      "* ",
      "و "
    ],
    background: [
      "الخلفية"
    ],
    but: [
      "* ",
      "لكن "
    ],
    examples: [
      "امثلة"
    ],
    feature: [
      "خاصية"
    ],
    given: [
      "* ",
      "بفرض "
    ],
    name: "Arabic",
    native: "العربية",
    rule: [
      "Rule"
    ],
    scenario: [
      "مثال",
      "سيناريو"
    ],
    scenarioOutline: [
      "سيناريو مخطط"
    ],
    then: [
      "* ",
      "اذاً ",
      "ثم "
    ],
    when: [
      "* ",
      "متى ",
      "عندما "
    ]
  },
  ast: {
    and: [
      "* ",
      "Y ",
      "Ya "
    ],
    background: [
      "Antecedentes"
    ],
    but: [
      "* ",
      "Peru "
    ],
    examples: [
      "Exemplos"
    ],
    feature: [
      "Carauterística"
    ],
    given: [
      "* ",
      "Dáu ",
      "Dada ",
      "Daos ",
      "Daes "
    ],
    name: "Asturian",
    native: "asturianu",
    rule: [
      "Rule"
    ],
    scenario: [
      "Exemplo",
      "Casu"
    ],
    scenarioOutline: [
      "Esbozu del casu"
    ],
    then: [
      "* ",
      "Entós "
    ],
    when: [
      "* ",
      "Cuando "
    ]
  },
  az: {
    and: [
      "* ",
      "Və ",
      "Həm "
    ],
    background: [
      "Keçmiş",
      "Kontekst"
    ],
    but: [
      "* ",
      "Amma ",
      "Ancaq "
    ],
    examples: [
      "Nümunələr"
    ],
    feature: [
      "Özəllik"
    ],
    given: [
      "* ",
      "Tutaq ki ",
      "Verilir "
    ],
    name: "Azerbaijani",
    native: "Azərbaycanca",
    rule: [
      "Rule"
    ],
    scenario: [
      "Nümunə",
      "Ssenari"
    ],
    scenarioOutline: [
      "Ssenarinin strukturu"
    ],
    then: [
      "* ",
      "O halda "
    ],
    when: [
      "* ",
      "Əgər ",
      "Nə vaxt ki "
    ]
  },
  be: {
    and: [
      "* ",
      "I ",
      "Ды ",
      "Таксама "
    ],
    background: [
      "Кантэкст"
    ],
    but: [
      "* ",
      "Але ",
      "Інакш "
    ],
    examples: [
      "Прыклады"
    ],
    feature: [
      "Функцыянальнасць",
      "Фіча"
    ],
    given: [
      "* ",
      "Няхай ",
      "Дадзена "
    ],
    name: "Belarusian",
    native: "Беларуская",
    rule: [
      "Правілы"
    ],
    scenario: [
      "Сцэнарый",
      "Cцэнар"
    ],
    scenarioOutline: [
      "Шаблон сцэнарыя",
      "Узор сцэнара"
    ],
    then: [
      "* ",
      "Тады "
    ],
    when: [
      "* ",
      "Калі "
    ]
  },
  bg: {
    and: [
      "* ",
      "И "
    ],
    background: [
      "Предистория"
    ],
    but: [
      "* ",
      "Но "
    ],
    examples: [
      "Примери"
    ],
    feature: [
      "Функционалност"
    ],
    given: [
      "* ",
      "Дадено "
    ],
    name: "Bulgarian",
    native: "български",
    rule: [
      "Правило"
    ],
    scenario: [
      "Пример",
      "Сценарий"
    ],
    scenarioOutline: [
      "Рамка на сценарий"
    ],
    then: [
      "* ",
      "То "
    ],
    when: [
      "* ",
      "Когато "
    ]
  },
  bm: {
    and: [
      "* ",
      "Dan "
    ],
    background: [
      "Latar Belakang"
    ],
    but: [
      "* ",
      "Tetapi ",
      "Tapi "
    ],
    examples: [
      "Contoh"
    ],
    feature: [
      "Fungsi"
    ],
    given: [
      "* ",
      "Diberi ",
      "Bagi "
    ],
    name: "Malay",
    native: "Bahasa Melayu",
    rule: [
      "Rule"
    ],
    scenario: [
      "Senario",
      "Situasi",
      "Keadaan"
    ],
    scenarioOutline: [
      "Kerangka Senario",
      "Kerangka Situasi",
      "Kerangka Keadaan",
      "Garis Panduan Senario"
    ],
    then: [
      "* ",
      "Maka ",
      "Kemudian "
    ],
    when: [
      "* ",
      "Apabila "
    ]
  },
  bs: {
    and: [
      "* ",
      "I ",
      "A "
    ],
    background: [
      "Pozadina"
    ],
    but: [
      "* ",
      "Ali "
    ],
    examples: [
      "Primjeri"
    ],
    feature: [
      "Karakteristika"
    ],
    given: [
      "* ",
      "Dato "
    ],
    name: "Bosnian",
    native: "Bosanski",
    rule: [
      "Rule"
    ],
    scenario: [
      "Primjer",
      "Scenariju",
      "Scenario"
    ],
    scenarioOutline: [
      "Scenariju-obris",
      "Scenario-outline"
    ],
    then: [
      "* ",
      "Zatim "
    ],
    when: [
      "* ",
      "Kada "
    ]
  },
  ca: {
    and: [
      "* ",
      "I "
    ],
    background: [
      "Rerefons",
      "Antecedents"
    ],
    but: [
      "* ",
      "Però "
    ],
    examples: [
      "Exemples"
    ],
    feature: [
      "Característica",
      "Funcionalitat"
    ],
    given: [
      "* ",
      "Donat ",
      "Donada ",
      "Atès ",
      "Atesa "
    ],
    name: "Catalan",
    native: "català",
    rule: [
      "Rule"
    ],
    scenario: [
      "Exemple",
      "Escenari"
    ],
    scenarioOutline: [
      "Esquema de l'escenari"
    ],
    then: [
      "* ",
      "Aleshores ",
      "Cal "
    ],
    when: [
      "* ",
      "Quan "
    ]
  },
  cs: {
    and: [
      "* ",
      "A také ",
      "A "
    ],
    background: [
      "Pozadí",
      "Kontext"
    ],
    but: [
      "* ",
      "Ale "
    ],
    examples: [
      "Příklady"
    ],
    feature: [
      "Požadavek"
    ],
    given: [
      "* ",
      "Pokud ",
      "Za předpokladu "
    ],
    name: "Czech",
    native: "Česky",
    rule: [
      "Pravidlo"
    ],
    scenario: [
      "Příklad",
      "Scénář"
    ],
    scenarioOutline: [
      "Náčrt Scénáře",
      "Osnova scénáře"
    ],
    then: [
      "* ",
      "Pak "
    ],
    when: [
      "* ",
      "Když "
    ]
  },
  "cy-GB": {
    and: [
      "* ",
      "A "
    ],
    background: [
      "Cefndir"
    ],
    but: [
      "* ",
      "Ond "
    ],
    examples: [
      "Enghreifftiau"
    ],
    feature: [
      "Arwedd"
    ],
    given: [
      "* ",
      "Anrhegedig a "
    ],
    name: "Welsh",
    native: "Cymraeg",
    rule: [
      "Rule"
    ],
    scenario: [
      "Enghraifft",
      "Scenario"
    ],
    scenarioOutline: [
      "Scenario Amlinellol"
    ],
    then: [
      "* ",
      "Yna "
    ],
    when: [
      "* ",
      "Pryd "
    ]
  },
  da: {
    and: [
      "* ",
      "Og "
    ],
    background: [
      "Baggrund"
    ],
    but: [
      "* ",
      "Men "
    ],
    examples: [
      "Eksempler"
    ],
    feature: [
      "Egenskab"
    ],
    given: [
      "* ",
      "Givet "
    ],
    name: "Danish",
    native: "dansk",
    rule: [
      "Regel"
    ],
    scenario: [
      "Eksempel",
      "Scenarie"
    ],
    scenarioOutline: [
      "Abstrakt Scenario"
    ],
    then: [
      "* ",
      "Så "
    ],
    when: [
      "* ",
      "Når "
    ]
  },
  de: {
    and: [
      "* ",
      "Und "
    ],
    background: [
      "Grundlage",
      "Hintergrund",
      "Voraussetzungen",
      "Vorbedingungen"
    ],
    but: [
      "* ",
      "Aber "
    ],
    examples: [
      "Beispiele"
    ],
    feature: [
      "Funktionalität",
      "Funktion"
    ],
    given: [
      "* ",
      "Angenommen ",
      "Gegeben sei ",
      "Gegeben seien "
    ],
    name: "German",
    native: "Deutsch",
    rule: [
      "Rule",
      "Regel"
    ],
    scenario: [
      "Beispiel",
      "Szenario"
    ],
    scenarioOutline: [
      "Szenariogrundriss",
      "Szenarien"
    ],
    then: [
      "* ",
      "Dann "
    ],
    when: [
      "* ",
      "Wenn "
    ]
  },
  el: {
    and: [
      "* ",
      "Και "
    ],
    background: [
      "Υπόβαθρο"
    ],
    but: [
      "* ",
      "Αλλά "
    ],
    examples: [
      "Παραδείγματα",
      "Σενάρια"
    ],
    feature: [
      "Δυνατότητα",
      "Λειτουργία"
    ],
    given: [
      "* ",
      "Δεδομένου "
    ],
    name: "Greek",
    native: "Ελληνικά",
    rule: [
      "Rule"
    ],
    scenario: [
      "Παράδειγμα",
      "Σενάριο"
    ],
    scenarioOutline: [
      "Περιγραφή Σεναρίου",
      "Περίγραμμα Σεναρίου"
    ],
    then: [
      "* ",
      "Τότε "
    ],
    when: [
      "* ",
      "Όταν "
    ]
  },
  em: {
    and: [
      "* ",
      "😂"
    ],
    background: [
      "💤"
    ],
    but: [
      "* ",
      "😔"
    ],
    examples: [
      "📓"
    ],
    feature: [
      "📚"
    ],
    given: [
      "* ",
      "😐"
    ],
    name: "Emoji",
    native: "😀",
    rule: [
      "Rule"
    ],
    scenario: [
      "🥒",
      "📕"
    ],
    scenarioOutline: [
      "📖"
    ],
    then: [
      "* ",
      "🙏"
    ],
    when: [
      "* ",
      "🎬"
    ]
  },
  en: {
    and: [
      "* ",
      "And "
    ],
    background: [
      "Background"
    ],
    but: [
      "* ",
      "But "
    ],
    examples: [
      "Examples",
      "Scenarios"
    ],
    feature: [
      "Feature",
      "Business Need",
      "Ability"
    ],
    given: [
      "* ",
      "Given "
    ],
    name: "English",
    native: "English",
    rule: [
      "Rule"
    ],
    scenario: [
      "Example",
      "Scenario"
    ],
    scenarioOutline: [
      "Scenario Outline",
      "Scenario Template"
    ],
    then: [
      "* ",
      "Then "
    ],
    when: [
      "* ",
      "When "
    ]
  },
  "en-Scouse": {
    and: [
      "* ",
      "An "
    ],
    background: [
      "Dis is what went down"
    ],
    but: [
      "* ",
      "Buh "
    ],
    examples: [
      "Examples"
    ],
    feature: [
      "Feature"
    ],
    given: [
      "* ",
      "Givun ",
      "Youse know when youse got "
    ],
    name: "Scouse",
    native: "Scouse",
    rule: [
      "Rule"
    ],
    scenario: [
      "The thing of it is"
    ],
    scenarioOutline: [
      "Wharrimean is"
    ],
    then: [
      "* ",
      "Dun ",
      "Den youse gotta "
    ],
    when: [
      "* ",
      "Wun ",
      "Youse know like when "
    ]
  },
  "en-au": {
    and: [
      "* ",
      "Too right "
    ],
    background: [
      "First off"
    ],
    but: [
      "* ",
      "Yeah nah "
    ],
    examples: [
      "You'll wanna"
    ],
    feature: [
      "Pretty much"
    ],
    given: [
      "* ",
      "Y'know "
    ],
    name: "Australian",
    native: "Australian",
    rule: [
      "Rule"
    ],
    scenario: [
      "Awww, look mate"
    ],
    scenarioOutline: [
      "Reckon it's like"
    ],
    then: [
      "* ",
      "But at the end of the day I reckon "
    ],
    when: [
      "* ",
      "It's just unbelievable "
    ]
  },
  "en-lol": {
    and: [
      "* ",
      "AN "
    ],
    background: [
      "B4"
    ],
    but: [
      "* ",
      "BUT "
    ],
    examples: [
      "EXAMPLZ"
    ],
    feature: [
      "OH HAI"
    ],
    given: [
      "* ",
      "I CAN HAZ "
    ],
    name: "LOLCAT",
    native: "LOLCAT",
    rule: [
      "Rule"
    ],
    scenario: [
      "MISHUN"
    ],
    scenarioOutline: [
      "MISHUN SRSLY"
    ],
    then: [
      "* ",
      "DEN "
    ],
    when: [
      "* ",
      "WEN "
    ]
  },
  "en-old": {
    and: [
      "* ",
      "Ond ",
      "7 "
    ],
    background: [
      "Aer",
      "Ær"
    ],
    but: [
      "* ",
      "Ac "
    ],
    examples: [
      "Se the",
      "Se þe",
      "Se ðe"
    ],
    feature: [
      "Hwaet",
      "Hwæt"
    ],
    given: [
      "* ",
      "Thurh ",
      "Þurh ",
      "Ðurh "
    ],
    name: "Old English",
    native: "Englisc",
    rule: [
      "Rule"
    ],
    scenario: [
      "Swa"
    ],
    scenarioOutline: [
      "Swa hwaer swa",
      "Swa hwær swa"
    ],
    then: [
      "* ",
      "Tha ",
      "Þa ",
      "Ða ",
      "Tha the ",
      "Þa þe ",
      "Ða ðe "
    ],
    when: [
      "* ",
      "Bæþsealf ",
      "Bæþsealfa ",
      "Bæþsealfe ",
      "Ciricæw ",
      "Ciricæwe ",
      "Ciricæwa "
    ]
  },
  "en-pirate": {
    and: [
      "* ",
      "Aye "
    ],
    background: [
      "Yo-ho-ho"
    ],
    but: [
      "* ",
      "Avast! "
    ],
    examples: [
      "Dead men tell no tales"
    ],
    feature: [
      "Ahoy matey!"
    ],
    given: [
      "* ",
      "Gangway! "
    ],
    name: "Pirate",
    native: "Pirate",
    rule: [
      "Rule"
    ],
    scenario: [
      "Heave to"
    ],
    scenarioOutline: [
      "Shiver me timbers"
    ],
    then: [
      "* ",
      "Let go and haul "
    ],
    when: [
      "* ",
      "Blimey! "
    ]
  },
  "en-tx": {
    and: [
      "Come hell or high water "
    ],
    background: [
      "Lemme tell y'all a story"
    ],
    but: [
      "Well now hold on, I'll you what "
    ],
    examples: [
      "Now that's a story longer than a cattle drive in July"
    ],
    feature: [
      "This ain’t my first rodeo",
      "All gussied up"
    ],
    given: [
      "Fixin' to ",
      "All git out "
    ],
    name: "Texas",
    native: "Texas",
    rule: [
      "Rule "
    ],
    scenario: [
      "All hat and no cattle"
    ],
    scenarioOutline: [
      "Serious as a snake bite",
      "Busy as a hound in flea season"
    ],
    then: [
      "There’s no tree but bears some fruit "
    ],
    when: [
      "Quick out of the chute "
    ]
  },
  eo: {
    and: [
      "* ",
      "Kaj "
    ],
    background: [
      "Fono"
    ],
    but: [
      "* ",
      "Sed "
    ],
    examples: [
      "Ekzemploj"
    ],
    feature: [
      "Trajto"
    ],
    given: [
      "* ",
      "Donitaĵo ",
      "Komence "
    ],
    name: "Esperanto",
    native: "Esperanto",
    rule: [
      "Regulo"
    ],
    scenario: [
      "Ekzemplo",
      "Scenaro",
      "Kazo"
    ],
    scenarioOutline: [
      "Konturo de la scenaro",
      "Skizo",
      "Kazo-skizo"
    ],
    then: [
      "* ",
      "Do "
    ],
    when: [
      "* ",
      "Se "
    ]
  },
  es: {
    and: [
      "* ",
      "Y ",
      "E "
    ],
    background: [
      "Antecedentes"
    ],
    but: [
      "* ",
      "Pero "
    ],
    examples: [
      "Ejemplos"
    ],
    feature: [
      "Característica",
      "Necesidad del negocio",
      "Requisito"
    ],
    given: [
      "* ",
      "Dado ",
      "Dada ",
      "Dados ",
      "Dadas "
    ],
    name: "Spanish",
    native: "español",
    rule: [
      "Regla",
      "Regla de negocio"
    ],
    scenario: [
      "Ejemplo",
      "Escenario"
    ],
    scenarioOutline: [
      "Esquema del escenario"
    ],
    then: [
      "* ",
      "Entonces "
    ],
    when: [
      "* ",
      "Cuando "
    ]
  },
  et: {
    and: [
      "* ",
      "Ja "
    ],
    background: [
      "Taust"
    ],
    but: [
      "* ",
      "Kuid "
    ],
    examples: [
      "Juhtumid"
    ],
    feature: [
      "Omadus"
    ],
    given: [
      "* ",
      "Eeldades "
    ],
    name: "Estonian",
    native: "eesti keel",
    rule: [
      "Reegel"
    ],
    scenario: [
      "Juhtum",
      "Stsenaarium"
    ],
    scenarioOutline: [
      "Raamjuhtum",
      "Raamstsenaarium"
    ],
    then: [
      "* ",
      "Siis "
    ],
    when: [
      "* ",
      "Kui "
    ]
  },
  fa: {
    and: [
      "* ",
      "و "
    ],
    background: [
      "زمینه",
      "پیش زمینه",
      "مقدمات"
    ],
    but: [
      "* ",
      "اما "
    ],
    examples: [
      "نمونه ها"
    ],
    feature: [
      "ویژگی",
      "قابلیت"
    ],
    given: [
      "* ",
      "با فرض ",
      "فرض کنید ",
      "با در نظر گرفتن "
    ],
    name: "Persian",
    native: "فارسی",
    rule: [
      "قانون"
    ],
    scenario: [
      "مثال",
      "سناریو"
    ],
    scenarioOutline: [
      "الگوی سناریو"
    ],
    then: [
      "* ",
      "آنگاه ",
      "سپس ",
      "انتظار می رود "
    ],
    when: [
      "* ",
      "هنگامی ",
      "وقتی "
    ]
  },
  fi: {
    and: [
      "* ",
      "Ja "
    ],
    background: [
      "Tausta"
    ],
    but: [
      "* ",
      "Mutta "
    ],
    examples: [
      "Tapaukset"
    ],
    feature: [
      "Ominaisuus"
    ],
    given: [
      "* ",
      "Oletetaan "
    ],
    name: "Finnish",
    native: "suomi",
    rule: [
      "Rule"
    ],
    scenario: [
      "Tapaus"
    ],
    scenarioOutline: [
      "Tapausaihio"
    ],
    then: [
      "* ",
      "Niin "
    ],
    when: [
      "* ",
      "Kun "
    ]
  },
  fr: {
    and: [
      "* ",
      "Et que ",
      "Et qu'",
      "Et "
    ],
    background: [
      "Contexte"
    ],
    but: [
      "* ",
      "Mais que ",
      "Mais qu'",
      "Mais "
    ],
    examples: [
      "Exemples"
    ],
    feature: [
      "Fonctionnalité"
    ],
    given: [
      "* ",
      "Soit ",
      "Sachant que ",
      "Sachant qu'",
      "Sachant ",
      "Etant donné que ",
      "Etant donné qu'",
      "Etant donné ",
      "Etant donnée ",
      "Etant donnés ",
      "Etant données ",
      "Étant donné que ",
      "Étant donné qu'",
      "Étant donné ",
      "Étant donnée ",
      "Étant donnés ",
      "Étant données "
    ],
    name: "French",
    native: "français",
    rule: [
      "Règle"
    ],
    scenario: [
      "Exemple",
      "Scénario"
    ],
    scenarioOutline: [
      "Plan du scénario",
      "Plan du Scénario"
    ],
    then: [
      "* ",
      "Alors ",
      "Donc "
    ],
    when: [
      "* ",
      "Quand ",
      "Lorsque ",
      "Lorsqu'"
    ]
  },
  ga: {
    and: [
      "* ",
      "Agus "
    ],
    background: [
      "Cúlra"
    ],
    but: [
      "* ",
      "Ach "
    ],
    examples: [
      "Samplaí"
    ],
    feature: [
      "Gné"
    ],
    given: [
      "* ",
      "Cuir i gcás go ",
      "Cuir i gcás nach ",
      "Cuir i gcás gur ",
      "Cuir i gcás nár "
    ],
    name: "Irish",
    native: "Gaeilge",
    rule: [
      "Riail"
    ],
    scenario: [
      "Sampla",
      "Cás"
    ],
    scenarioOutline: [
      "Cás Achomair"
    ],
    then: [
      "* ",
      "Ansin "
    ],
    when: [
      "* ",
      "Nuair a ",
      "Nuair nach ",
      "Nuair ba ",
      "Nuair nár "
    ]
  },
  gj: {
    and: [
      "* ",
      "અને "
    ],
    background: [
      "બેકગ્રાઉન્ડ"
    ],
    but: [
      "* ",
      "પણ "
    ],
    examples: [
      "ઉદાહરણો"
    ],
    feature: [
      "લક્ષણ",
      "વ્યાપાર જરૂર",
      "ક્ષમતા"
    ],
    given: [
      "* ",
      "આપેલ છે "
    ],
    name: "Gujarati",
    native: "ગુજરાતી",
    rule: [
      "નિયમ"
    ],
    scenario: [
      "ઉદાહરણ",
      "સ્થિતિ"
    ],
    scenarioOutline: [
      "પરિદ્દશ્ય રૂપરેખા",
      "પરિદ્દશ્ય ઢાંચો"
    ],
    then: [
      "* ",
      "પછી "
    ],
    when: [
      "* ",
      "ક્યારે "
    ]
  },
  gl: {
    and: [
      "* ",
      "E "
    ],
    background: [
      "Contexto"
    ],
    but: [
      "* ",
      "Mais ",
      "Pero "
    ],
    examples: [
      "Exemplos"
    ],
    feature: [
      "Característica"
    ],
    given: [
      "* ",
      "Dado ",
      "Dada ",
      "Dados ",
      "Dadas "
    ],
    name: "Galician",
    native: "galego",
    rule: [
      "Rule"
    ],
    scenario: [
      "Exemplo",
      "Escenario"
    ],
    scenarioOutline: [
      "Esbozo do escenario"
    ],
    then: [
      "* ",
      "Entón ",
      "Logo "
    ],
    when: [
      "* ",
      "Cando "
    ]
  },
  he: {
    and: [
      "* ",
      "וגם "
    ],
    background: [
      "רקע"
    ],
    but: [
      "* ",
      "אבל "
    ],
    examples: [
      "דוגמאות"
    ],
    feature: [
      "תכונה"
    ],
    given: [
      "* ",
      "בהינתן "
    ],
    name: "Hebrew",
    native: "עברית",
    rule: [
      "כלל"
    ],
    scenario: [
      "דוגמא",
      "תרחיש"
    ],
    scenarioOutline: [
      "תבנית תרחיש"
    ],
    then: [
      "* ",
      "אז ",
      "אזי "
    ],
    when: [
      "* ",
      "כאשר "
    ]
  },
  hi: {
    and: [
      "* ",
      "और ",
      "तथा "
    ],
    background: [
      "पृष्ठभूमि"
    ],
    but: [
      "* ",
      "पर ",
      "परन्तु ",
      "किन्तु "
    ],
    examples: [
      "उदाहरण"
    ],
    feature: [
      "रूप लेख"
    ],
    given: [
      "* ",
      "अगर ",
      "यदि ",
      "चूंकि "
    ],
    name: "Hindi",
    native: "हिंदी",
    rule: [
      "नियम"
    ],
    scenario: [
      "परिदृश्य"
    ],
    scenarioOutline: [
      "परिदृश्य रूपरेखा"
    ],
    then: [
      "* ",
      "तब ",
      "तदा "
    ],
    when: [
      "* ",
      "जब ",
      "कदा "
    ]
  },
  hr: {
    and: [
      "* ",
      "I "
    ],
    background: [
      "Pozadina"
    ],
    but: [
      "* ",
      "Ali "
    ],
    examples: [
      "Primjeri",
      "Scenariji"
    ],
    feature: [
      "Osobina",
      "Mogućnost",
      "Mogucnost"
    ],
    given: [
      "* ",
      "Zadan ",
      "Zadani ",
      "Zadano ",
      "Ukoliko "
    ],
    name: "Croatian",
    native: "hrvatski",
    rule: [
      "Rule"
    ],
    scenario: [
      "Primjer",
      "Scenarij"
    ],
    scenarioOutline: [
      "Skica",
      "Koncept"
    ],
    then: [
      "* ",
      "Onda "
    ],
    when: [
      "* ",
      "Kada ",
      "Kad "
    ]
  },
  ht: {
    and: [
      "* ",
      "Ak ",
      "Epi ",
      "E "
    ],
    background: [
      "Kontèks",
      "Istorik"
    ],
    but: [
      "* ",
      "Men "
    ],
    examples: [
      "Egzanp"
    ],
    feature: [
      "Karakteristik",
      "Mak",
      "Fonksyonalite"
    ],
    given: [
      "* ",
      "Sipoze ",
      "Sipoze ke ",
      "Sipoze Ke "
    ],
    name: "Creole",
    native: "kreyòl",
    rule: [
      "Rule"
    ],
    scenario: [
      "Senaryo"
    ],
    scenarioOutline: [
      "Plan senaryo",
      "Plan Senaryo",
      "Senaryo deskripsyon",
      "Senaryo Deskripsyon",
      "Dyagram senaryo",
      "Dyagram Senaryo"
    ],
    then: [
      "* ",
      "Lè sa a ",
      "Le sa a "
    ],
    when: [
      "* ",
      "Lè ",
      "Le "
    ]
  },
  hu: {
    and: [
      "* ",
      "És "
    ],
    background: [
      "Háttér"
    ],
    but: [
      "* ",
      "De "
    ],
    examples: [
      "Példák"
    ],
    feature: [
      "Jellemző"
    ],
    given: [
      "* ",
      "Amennyiben ",
      "Adott "
    ],
    name: "Hungarian",
    native: "magyar",
    rule: [
      "Szabály"
    ],
    scenario: [
      "Példa",
      "Forgatókönyv"
    ],
    scenarioOutline: [
      "Forgatókönyv vázlat"
    ],
    then: [
      "* ",
      "Akkor "
    ],
    when: [
      "* ",
      "Majd ",
      "Ha ",
      "Amikor "
    ]
  },
  id: {
    and: [
      "* ",
      "Dan "
    ],
    background: [
      "Dasar",
      "Latar Belakang"
    ],
    but: [
      "* ",
      "Tapi ",
      "Tetapi "
    ],
    examples: [
      "Contoh",
      "Misal"
    ],
    feature: [
      "Fitur"
    ],
    given: [
      "* ",
      "Dengan ",
      "Diketahui ",
      "Diasumsikan ",
      "Bila ",
      "Jika "
    ],
    name: "Indonesian",
    native: "Bahasa Indonesia",
    rule: [
      "Rule",
      "Aturan"
    ],
    scenario: [
      "Skenario"
    ],
    scenarioOutline: [
      "Skenario konsep",
      "Garis-Besar Skenario"
    ],
    then: [
      "* ",
      "Maka ",
      "Kemudian "
    ],
    when: [
      "* ",
      "Ketika "
    ]
  },
  is: {
    and: [
      "* ",
      "Og "
    ],
    background: [
      "Bakgrunnur"
    ],
    but: [
      "* ",
      "En "
    ],
    examples: [
      "Dæmi",
      "Atburðarásir"
    ],
    feature: [
      "Eiginleiki"
    ],
    given: [
      "* ",
      "Ef "
    ],
    name: "Icelandic",
    native: "Íslenska",
    rule: [
      "Rule"
    ],
    scenario: [
      "Atburðarás"
    ],
    scenarioOutline: [
      "Lýsing Atburðarásar",
      "Lýsing Dæma"
    ],
    then: [
      "* ",
      "Þá "
    ],
    when: [
      "* ",
      "Þegar "
    ]
  },
  it: {
    and: [
      "* ",
      "E ",
      "Ed "
    ],
    background: [
      "Contesto"
    ],
    but: [
      "* ",
      "Ma "
    ],
    examples: [
      "Esempi"
    ],
    feature: [
      "Funzionalità",
      "Esigenza di Business",
      "Abilità"
    ],
    given: [
      "* ",
      "Dato ",
      "Data ",
      "Dati ",
      "Date "
    ],
    name: "Italian",
    native: "italiano",
    rule: [
      "Regola"
    ],
    scenario: [
      "Esempio",
      "Scenario"
    ],
    scenarioOutline: [
      "Schema dello scenario"
    ],
    then: [
      "* ",
      "Allora "
    ],
    when: [
      "* ",
      "Quando "
    ]
  },
  ja: {
    and: [
      "* ",
      "且つ",
      "かつ"
    ],
    background: [
      "背景"
    ],
    but: [
      "* ",
      "然し",
      "しかし",
      "但し",
      "ただし"
    ],
    examples: [
      "例",
      "サンプル"
    ],
    feature: [
      "フィーチャ",
      "機能"
    ],
    given: [
      "* ",
      "前提"
    ],
    name: "Japanese",
    native: "日本語",
    rule: [
      "ルール"
    ],
    scenario: [
      "シナリオ"
    ],
    scenarioOutline: [
      "シナリオアウトライン",
      "シナリオテンプレート",
      "テンプレ",
      "シナリオテンプレ"
    ],
    then: [
      "* ",
      "ならば"
    ],
    when: [
      "* ",
      "もし"
    ]
  },
  jv: {
    and: [
      "* ",
      "Lan "
    ],
    background: [
      "Dasar"
    ],
    but: [
      "* ",
      "Tapi ",
      "Nanging ",
      "Ananging "
    ],
    examples: [
      "Conto",
      "Contone"
    ],
    feature: [
      "Fitur"
    ],
    given: [
      "* ",
      "Nalika ",
      "Nalikaning "
    ],
    name: "Javanese",
    native: "Basa Jawa",
    rule: [
      "Rule"
    ],
    scenario: [
      "Skenario"
    ],
    scenarioOutline: [
      "Konsep skenario"
    ],
    then: [
      "* ",
      "Njuk ",
      "Banjur "
    ],
    when: [
      "* ",
      "Manawa ",
      "Menawa "
    ]
  },
  ka: {
    and: [
      "* ",
      "და ",
      "ასევე "
    ],
    background: [
      "კონტექსტი"
    ],
    but: [
      "* ",
      "მაგრამ ",
      "თუმცა "
    ],
    examples: [
      "მაგალითები"
    ],
    feature: [
      "თვისება",
      "მოთხოვნა"
    ],
    given: [
      "* ",
      "მოცემული ",
      "მოცემულია ",
      "ვთქვათ "
    ],
    name: "Georgian",
    native: "ქართული",
    rule: [
      "წესი"
    ],
    scenario: [
      "მაგალითად",
      "მაგალითი",
      "მაგ",
      "სცენარი"
    ],
    scenarioOutline: [
      "სცენარის ნიმუში",
      "სცენარის შაბლონი",
      "ნიმუში",
      "შაბლონი"
    ],
    then: [
      "* ",
      "მაშინ "
    ],
    when: [
      "* ",
      "როდესაც ",
      "როცა ",
      "როგორც კი ",
      "თუ "
    ]
  },
  kn: {
    and: [
      "* ",
      "ಮತ್ತು "
    ],
    background: [
      "ಹಿನ್ನೆಲೆ"
    ],
    but: [
      "* ",
      "ಆದರೆ "
    ],
    examples: [
      "ಉದಾಹರಣೆಗಳು"
    ],
    feature: [
      "ಹೆಚ್ಚಳ"
    ],
    given: [
      "* ",
      "ನೀಡಿದ "
    ],
    name: "Kannada",
    native: "ಕನ್ನಡ",
    rule: [
      "Rule"
    ],
    scenario: [
      "ಉದಾಹರಣೆ",
      "ಕಥಾಸಾರಾಂಶ"
    ],
    scenarioOutline: [
      "ವಿವರಣೆ"
    ],
    then: [
      "* ",
      "ನಂತರ "
    ],
    when: [
      "* ",
      "ಸ್ಥಿತಿಯನ್ನು "
    ]
  },
  ko: {
    and: [
      "* ",
      "그리고 "
    ],
    background: [
      "배경"
    ],
    but: [
      "* ",
      "하지만 ",
      "단 "
    ],
    examples: [
      "예"
    ],
    feature: [
      "기능"
    ],
    given: [
      "* ",
      "조건 ",
      "먼저 "
    ],
    name: "Korean",
    native: "한국어",
    rule: [
      "규칙"
    ],
    scenario: [
      "시나리오"
    ],
    scenarioOutline: [
      "시나리오 개요"
    ],
    then: [
      "* ",
      "그러면 "
    ],
    when: [
      "* ",
      "만일 ",
      "만약 "
    ]
  },
  lt: {
    and: [
      "* ",
      "Ir "
    ],
    background: [
      "Kontekstas"
    ],
    but: [
      "* ",
      "Bet "
    ],
    examples: [
      "Pavyzdžiai",
      "Scenarijai",
      "Variantai"
    ],
    feature: [
      "Savybė"
    ],
    given: [
      "* ",
      "Duota "
    ],
    name: "Lithuanian",
    native: "lietuvių kalba",
    rule: [
      "Rule"
    ],
    scenario: [
      "Pavyzdys",
      "Scenarijus"
    ],
    scenarioOutline: [
      "Scenarijaus šablonas"
    ],
    then: [
      "* ",
      "Tada "
    ],
    when: [
      "* ",
      "Kai "
    ]
  },
  lu: {
    and: [
      "* ",
      "an ",
      "a "
    ],
    background: [
      "Hannergrond"
    ],
    but: [
      "* ",
      "awer ",
      "mä "
    ],
    examples: [
      "Beispiller"
    ],
    feature: [
      "Funktionalitéit"
    ],
    given: [
      "* ",
      "ugeholl "
    ],
    name: "Luxemburgish",
    native: "Lëtzebuergesch",
    rule: [
      "Rule"
    ],
    scenario: [
      "Beispill",
      "Szenario"
    ],
    scenarioOutline: [
      "Plang vum Szenario"
    ],
    then: [
      "* ",
      "dann "
    ],
    when: [
      "* ",
      "wann "
    ]
  },
  lv: {
    and: [
      "* ",
      "Un "
    ],
    background: [
      "Konteksts",
      "Situācija"
    ],
    but: [
      "* ",
      "Bet "
    ],
    examples: [
      "Piemēri",
      "Paraugs"
    ],
    feature: [
      "Funkcionalitāte",
      "Fīča"
    ],
    given: [
      "* ",
      "Kad "
    ],
    name: "Latvian",
    native: "latviešu",
    rule: [
      "Rule"
    ],
    scenario: [
      "Piemērs",
      "Scenārijs"
    ],
    scenarioOutline: [
      "Scenārijs pēc parauga"
    ],
    then: [
      "* ",
      "Tad "
    ],
    when: [
      "* ",
      "Ja "
    ]
  },
  "mk-Cyrl": {
    and: [
      "* ",
      "И "
    ],
    background: [
      "Контекст",
      "Содржина"
    ],
    but: [
      "* ",
      "Но "
    ],
    examples: [
      "Примери",
      "Сценарија"
    ],
    feature: [
      "Функционалност",
      "Бизнис потреба",
      "Можност"
    ],
    given: [
      "* ",
      "Дадено ",
      "Дадена "
    ],
    name: "Macedonian",
    native: "Македонски",
    rule: [
      "Rule"
    ],
    scenario: [
      "Пример",
      "Сценарио",
      "На пример"
    ],
    scenarioOutline: [
      "Преглед на сценарија",
      "Скица",
      "Концепт"
    ],
    then: [
      "* ",
      "Тогаш "
    ],
    when: [
      "* ",
      "Кога "
    ]
  },
  "mk-Latn": {
    and: [
      "* ",
      "I "
    ],
    background: [
      "Kontekst",
      "Sodrzhina"
    ],
    but: [
      "* ",
      "No "
    ],
    examples: [
      "Primeri",
      "Scenaria"
    ],
    feature: [
      "Funkcionalnost",
      "Biznis potreba",
      "Mozhnost"
    ],
    given: [
      "* ",
      "Dadeno ",
      "Dadena "
    ],
    name: "Macedonian (Latin)",
    native: "Makedonski (Latinica)",
    rule: [
      "Rule"
    ],
    scenario: [
      "Scenario",
      "Na primer"
    ],
    scenarioOutline: [
      "Pregled na scenarija",
      "Skica",
      "Koncept"
    ],
    then: [
      "* ",
      "Togash "
    ],
    when: [
      "* ",
      "Koga "
    ]
  },
  mn: {
    and: [
      "* ",
      "Мөн ",
      "Тэгээд "
    ],
    background: [
      "Агуулга"
    ],
    but: [
      "* ",
      "Гэхдээ ",
      "Харин "
    ],
    examples: [
      "Тухайлбал"
    ],
    feature: [
      "Функц",
      "Функционал"
    ],
    given: [
      "* ",
      "Өгөгдсөн нь ",
      "Анх "
    ],
    name: "Mongolian",
    native: "монгол",
    rule: [
      "Rule"
    ],
    scenario: [
      "Сценар"
    ],
    scenarioOutline: [
      "Сценарын төлөвлөгөө"
    ],
    then: [
      "* ",
      "Тэгэхэд ",
      "Үүний дараа "
    ],
    when: [
      "* ",
      "Хэрэв "
    ]
  },
  ne: {
    and: [
      "* ",
      "र ",
      "अनि "
    ],
    background: [
      "पृष्ठभूमी"
    ],
    but: [
      "* ",
      "तर "
    ],
    examples: [
      "उदाहरण",
      "उदाहरणहरु"
    ],
    feature: [
      "सुविधा",
      "विशेषता"
    ],
    given: [
      "* ",
      "दिइएको ",
      "दिएको ",
      "यदि "
    ],
    name: "Nepali",
    native: "नेपाली",
    rule: [
      "नियम"
    ],
    scenario: [
      "परिदृश्य"
    ],
    scenarioOutline: [
      "परिदृश्य रूपरेखा"
    ],
    then: [
      "* ",
      "त्यसपछि ",
      "अनी "
    ],
    when: [
      "* ",
      "जब "
    ]
  },
  nl: {
    and: [
      "* ",
      "En "
    ],
    background: [
      "Achtergrond"
    ],
    but: [
      "* ",
      "Maar "
    ],
    examples: [
      "Voorbeelden"
    ],
    feature: [
      "Functionaliteit"
    ],
    given: [
      "* ",
      "Gegeven ",
      "Stel "
    ],
    name: "Dutch",
    native: "Nederlands",
    rule: [
      "Regel"
    ],
    scenario: [
      "Voorbeeld",
      "Scenario"
    ],
    scenarioOutline: [
      "Abstract Scenario"
    ],
    then: [
      "* ",
      "Dan "
    ],
    when: [
      "* ",
      "Als ",
      "Wanneer "
    ]
  },
  no: {
    and: [
      "* ",
      "Og "
    ],
    background: [
      "Bakgrunn"
    ],
    but: [
      "* ",
      "Men "
    ],
    examples: [
      "Eksempler"
    ],
    feature: [
      "Egenskap"
    ],
    given: [
      "* ",
      "Gitt "
    ],
    name: "Norwegian",
    native: "norsk",
    rule: [
      "Regel"
    ],
    scenario: [
      "Eksempel",
      "Scenario"
    ],
    scenarioOutline: [
      "Scenariomal",
      "Abstrakt Scenario"
    ],
    then: [
      "* ",
      "Så "
    ],
    when: [
      "* ",
      "Når "
    ]
  },
  pa: {
    and: [
      "* ",
      "ਅਤੇ "
    ],
    background: [
      "ਪਿਛੋਕੜ"
    ],
    but: [
      "* ",
      "ਪਰ "
    ],
    examples: [
      "ਉਦਾਹਰਨਾਂ"
    ],
    feature: [
      "ਖਾਸੀਅਤ",
      "ਮੁਹਾਂਦਰਾ",
      "ਨਕਸ਼ ਨੁਹਾਰ"
    ],
    given: [
      "* ",
      "ਜੇਕਰ ",
      "ਜਿਵੇਂ ਕਿ "
    ],
    name: "Panjabi",
    native: "ਪੰਜਾਬੀ",
    rule: [
      "Rule"
    ],
    scenario: [
      "ਉਦਾਹਰਨ",
      "ਪਟਕਥਾ"
    ],
    scenarioOutline: [
      "ਪਟਕਥਾ ਢਾਂਚਾ",
      "ਪਟਕਥਾ ਰੂਪ ਰੇਖਾ"
    ],
    then: [
      "* ",
      "ਤਦ "
    ],
    when: [
      "* ",
      "ਜਦੋਂ "
    ]
  },
  pl: {
    and: [
      "* ",
      "Oraz ",
      "I "
    ],
    background: [
      "Założenia"
    ],
    but: [
      "* ",
      "Ale "
    ],
    examples: [
      "Przykłady"
    ],
    feature: [
      "Właściwość",
      "Funkcja",
      "Aspekt",
      "Potrzeba biznesowa"
    ],
    given: [
      "* ",
      "Zakładając ",
      "Mając ",
      "Zakładając, że "
    ],
    name: "Polish",
    native: "polski",
    rule: [
      "Zasada",
      "Reguła"
    ],
    scenario: [
      "Przykład",
      "Scenariusz"
    ],
    scenarioOutline: [
      "Szablon scenariusza"
    ],
    then: [
      "* ",
      "Wtedy "
    ],
    when: [
      "* ",
      "Jeżeli ",
      "Jeśli ",
      "Gdy ",
      "Kiedy "
    ]
  },
  pt: {
    and: [
      "* ",
      "E "
    ],
    background: [
      "Contexto",
      "Cenário de Fundo",
      "Cenario de Fundo",
      "Fundo"
    ],
    but: [
      "* ",
      "Mas "
    ],
    examples: [
      "Exemplos",
      "Cenários",
      "Cenarios"
    ],
    feature: [
      "Funcionalidade",
      "Característica",
      "Caracteristica"
    ],
    given: [
      "* ",
      "Dado ",
      "Dada ",
      "Dados ",
      "Dadas "
    ],
    name: "Portuguese",
    native: "português",
    rule: [
      "Regra"
    ],
    scenario: [
      "Exemplo",
      "Cenário",
      "Cenario"
    ],
    scenarioOutline: [
      "Esquema do Cenário",
      "Esquema do Cenario",
      "Delineação do Cenário",
      "Delineacao do Cenario"
    ],
    then: [
      "* ",
      "Então ",
      "Entao "
    ],
    when: [
      "* ",
      "Quando "
    ]
  },
  ro: {
    and: [
      "* ",
      "Si ",
      "Și ",
      "Şi "
    ],
    background: [
      "Context"
    ],
    but: [
      "* ",
      "Dar "
    ],
    examples: [
      "Exemple"
    ],
    feature: [
      "Functionalitate",
      "Funcționalitate",
      "Funcţionalitate"
    ],
    given: [
      "* ",
      "Date fiind ",
      "Dat fiind ",
      "Dată fiind",
      "Dati fiind ",
      "Dați fiind ",
      "Daţi fiind "
    ],
    name: "Romanian",
    native: "română",
    rule: [
      "Rule"
    ],
    scenario: [
      "Exemplu",
      "Scenariu"
    ],
    scenarioOutline: [
      "Structura scenariu",
      "Structură scenariu"
    ],
    then: [
      "* ",
      "Atunci "
    ],
    when: [
      "* ",
      "Cand ",
      "Când "
    ]
  },
  ru: {
    and: [
      "* ",
      "И ",
      "К тому же ",
      "Также "
    ],
    background: [
      "Предыстория",
      "Контекст"
    ],
    but: [
      "* ",
      "Но ",
      "А ",
      "Иначе "
    ],
    examples: [
      "Примеры",
      "Значения"
    ],
    feature: [
      "Функция",
      "Функциональность",
      "Функционал",
      "Свойство",
      "Фича"
    ],
    given: [
      "* ",
      "Допустим ",
      "Дано ",
      "Пусть "
    ],
    name: "Russian",
    native: "русский",
    rule: [
      "Правило"
    ],
    scenario: [
      "Пример",
      "Сценарий"
    ],
    scenarioOutline: [
      "Структура сценария",
      "Шаблон сценария"
    ],
    then: [
      "* ",
      "То ",
      "Затем ",
      "Тогда "
    ],
    when: [
      "* ",
      "Когда ",
      "Если "
    ]
  },
  sk: {
    and: [
      "* ",
      "A ",
      "A tiež ",
      "A taktiež ",
      "A zároveň "
    ],
    background: [
      "Pozadie"
    ],
    but: [
      "* ",
      "Ale "
    ],
    examples: [
      "Príklady"
    ],
    feature: [
      "Požiadavka",
      "Funkcia",
      "Vlastnosť"
    ],
    given: [
      "* ",
      "Pokiaľ ",
      "Za predpokladu "
    ],
    name: "Slovak",
    native: "Slovensky",
    rule: [
      "Rule"
    ],
    scenario: [
      "Príklad",
      "Scenár"
    ],
    scenarioOutline: [
      "Náčrt Scenáru",
      "Náčrt Scenára",
      "Osnova Scenára"
    ],
    then: [
      "* ",
      "Tak ",
      "Potom "
    ],
    when: [
      "* ",
      "Keď ",
      "Ak "
    ]
  },
  sl: {
    and: [
      "In ",
      "Ter "
    ],
    background: [
      "Kontekst",
      "Osnova",
      "Ozadje"
    ],
    but: [
      "Toda ",
      "Ampak ",
      "Vendar "
    ],
    examples: [
      "Primeri",
      "Scenariji"
    ],
    feature: [
      "Funkcionalnost",
      "Funkcija",
      "Možnosti",
      "Moznosti",
      "Lastnost",
      "Značilnost"
    ],
    given: [
      "Dano ",
      "Podano ",
      "Zaradi ",
      "Privzeto "
    ],
    name: "Slovenian",
    native: "Slovenski",
    rule: [
      "Rule"
    ],
    scenario: [
      "Primer",
      "Scenarij"
    ],
    scenarioOutline: [
      "Struktura scenarija",
      "Skica",
      "Koncept",
      "Oris scenarija",
      "Osnutek"
    ],
    then: [
      "Nato ",
      "Potem ",
      "Takrat "
    ],
    when: [
      "Ko ",
      "Ce ",
      "Če ",
      "Kadar "
    ]
  },
  "sr-Cyrl": {
    and: [
      "* ",
      "И "
    ],
    background: [
      "Контекст",
      "Основа",
      "Позадина"
    ],
    but: [
      "* ",
      "Али "
    ],
    examples: [
      "Примери",
      "Сценарији"
    ],
    feature: [
      "Функционалност",
      "Могућност",
      "Особина"
    ],
    given: [
      "* ",
      "За дато ",
      "За дате ",
      "За дати "
    ],
    name: "Serbian",
    native: "Српски",
    rule: [
      "Правило"
    ],
    scenario: [
      "Сценарио",
      "Пример"
    ],
    scenarioOutline: [
      "Структура сценарија",
      "Скица",
      "Концепт"
    ],
    then: [
      "* ",
      "Онда "
    ],
    when: [
      "* ",
      "Када ",
      "Кад "
    ]
  },
  "sr-Latn": {
    and: [
      "* ",
      "I "
    ],
    background: [
      "Kontekst",
      "Osnova",
      "Pozadina"
    ],
    but: [
      "* ",
      "Ali "
    ],
    examples: [
      "Primeri",
      "Scenariji"
    ],
    feature: [
      "Funkcionalnost",
      "Mogućnost",
      "Mogucnost",
      "Osobina"
    ],
    given: [
      "* ",
      "Za dato ",
      "Za date ",
      "Za dati "
    ],
    name: "Serbian (Latin)",
    native: "Srpski (Latinica)",
    rule: [
      "Pravilo"
    ],
    scenario: [
      "Scenario",
      "Primer"
    ],
    scenarioOutline: [
      "Struktura scenarija",
      "Skica",
      "Koncept"
    ],
    then: [
      "* ",
      "Onda "
    ],
    when: [
      "* ",
      "Kada ",
      "Kad "
    ]
  },
  sv: {
    and: [
      "* ",
      "Och "
    ],
    background: [
      "Bakgrund"
    ],
    but: [
      "* ",
      "Men "
    ],
    examples: [
      "Exempel"
    ],
    feature: [
      "Egenskap"
    ],
    given: [
      "* ",
      "Givet "
    ],
    name: "Swedish",
    native: "Svenska",
    rule: [
      "Regel"
    ],
    scenario: [
      "Scenario"
    ],
    scenarioOutline: [
      "Abstrakt Scenario",
      "Scenariomall"
    ],
    then: [
      "* ",
      "Så "
    ],
    when: [
      "* ",
      "När "
    ]
  },
  ta: {
    and: [
      "* ",
      "மேலும் ",
      "மற்றும் "
    ],
    background: [
      "பின்னணி"
    ],
    but: [
      "* ",
      "ஆனால் "
    ],
    examples: [
      "எடுத்துக்காட்டுகள்",
      "காட்சிகள்",
      "நிலைமைகளில்"
    ],
    feature: [
      "அம்சம்",
      "வணிக தேவை",
      "திறன்"
    ],
    given: [
      "* ",
      "கொடுக்கப்பட்ட "
    ],
    name: "Tamil",
    native: "தமிழ்",
    rule: [
      "Rule"
    ],
    scenario: [
      "உதாரணமாக",
      "காட்சி"
    ],
    scenarioOutline: [
      "காட்சி சுருக்கம்",
      "காட்சி வார்ப்புரு"
    ],
    then: [
      "* ",
      "அப்பொழுது "
    ],
    when: [
      "* ",
      "எப்போது "
    ]
  },
  th: {
    and: [
      "* ",
      "และ "
    ],
    background: [
      "แนวคิด"
    ],
    but: [
      "* ",
      "แต่ "
    ],
    examples: [
      "ชุดของตัวอย่าง",
      "ชุดของเหตุการณ์"
    ],
    feature: [
      "โครงหลัก",
      "ความต้องการทางธุรกิจ",
      "ความสามารถ"
    ],
    given: [
      "* ",
      "กำหนดให้ "
    ],
    name: "Thai",
    native: "ไทย",
    rule: [
      "Rule"
    ],
    scenario: [
      "เหตุการณ์"
    ],
    scenarioOutline: [
      "สรุปเหตุการณ์",
      "โครงสร้างของเหตุการณ์"
    ],
    then: [
      "* ",
      "ดังนั้น "
    ],
    when: [
      "* ",
      "เมื่อ "
    ]
  },
  te: {
    and: [
      "* ",
      "మరియు "
    ],
    background: [
      "నేపథ్యం"
    ],
    but: [
      "* ",
      "కాని "
    ],
    examples: [
      "ఉదాహరణలు"
    ],
    feature: [
      "గుణము"
    ],
    given: [
      "* ",
      "చెప్పబడినది "
    ],
    name: "Telugu",
    native: "తెలుగు",
    rule: [
      "Rule"
    ],
    scenario: [
      "ఉదాహరణ",
      "సన్నివేశం"
    ],
    scenarioOutline: [
      "కథనం"
    ],
    then: [
      "* ",
      "అప్పుడు "
    ],
    when: [
      "* ",
      "ఈ పరిస్థితిలో "
    ]
  },
  tlh: {
    and: [
      "* ",
      "'ej ",
      "latlh "
    ],
    background: [
      "mo'"
    ],
    but: [
      "* ",
      "'ach ",
      "'a "
    ],
    examples: [
      "ghantoH",
      "lutmey"
    ],
    feature: [
      "Qap",
      "Qu'meH 'ut",
      "perbogh",
      "poQbogh malja'",
      "laH"
    ],
    given: [
      "* ",
      "ghu' noblu' ",
      "DaH ghu' bejlu' "
    ],
    name: "Klingon",
    native: "tlhIngan",
    rule: [
      "Rule"
    ],
    scenario: [
      "lut"
    ],
    scenarioOutline: [
      "lut chovnatlh"
    ],
    then: [
      "* ",
      "vaj "
    ],
    when: [
      "* ",
      "qaSDI' "
    ]
  },
  tr: {
    and: [
      "* ",
      "Ve ",
      "Hem de ",
      "Bir de ",
      "Ayrıca ",
      "İlaveten ",
      "Buna ek olarak "
    ],
    background: [
      "Geçmiş",
      "Arka Plan",
      "Ön Koşul",
      "Önkoşul",
      "Önceki Durum",
      "Giriş",
      "Mukaddime",
      "Mevcut Durum"
    ],
    but: [
      "* ",
      "Fakat ",
      "Ama ",
      "Ancak ",
      "Yalnız ",
      "Lakin ",
      "Meğer ki ",
      "Buna mukabil ",
      "Aksi halde "
    ],
    examples: [
      "Örnekler",
      "Değerler"
    ],
    feature: [
      "Özellik",
      "İş Gereksinimi",
      "Gereksinim",
      "İşlev",
      "Kullanıcı Hikayesi",
      "Yetenek",
      "Teknik Gereksinim"
    ],
    given: [
      "* ",
      "Mevcut ",
      "Önceden ",
      "Geçmişte ",
      "Daha önce ",
      "Halihazırda ",
      "Zaten ",
      "Sistemde ",
      "Diyelim ki ",
      "Varsayalım ki ",
      "Farz edelim ki ",
      "Kabul edelim ki ",
      "Başlangıçta ",
      "Varsayılan olarak ",
      "Biliniyor ki "
    ],
    name: "Turkish",
    native: "Türkçe",
    rule: [
      "Kural",
      "İş Kuralı",
      "Kaide",
      "Hüküm",
      "Madde"
    ],
    scenario: [
      "Örnek",
      "Senaryo",
      "Durum",
      "Vaka"
    ],
    scenarioOutline: [
      "Senaryo taslağı",
      "Senaryo şablonu"
    ],
    then: [
      "* ",
      "Beklenen ",
      "O zaman ",
      "Sonuç olarak ",
      "Böylece ",
      "Bunun üzerine ",
      "Bu durumda ",
      "O takdirde ",
      "Şu halde ",
      "Netice itibariyle ",
      "Buna binaen "
    ],
    when: [
      "* ",
      "Eğer ",
      "Eğer ki ",
      "Ne zaman ",
      "Ne zaman ki ",
      "Şayet "
    ]
  },
  tt: {
    and: [
      "* ",
      "Һәм ",
      "Вә "
    ],
    background: [
      "Кереш"
    ],
    but: [
      "* ",
      "Ләкин ",
      "Әмма "
    ],
    examples: [
      "Үрнәкләр",
      "Мисаллар"
    ],
    feature: [
      "Мөмкинлек",
      "Үзенчәлеклелек"
    ],
    given: [
      "* ",
      "Әйтик "
    ],
    name: "Tatar",
    native: "Татарча",
    rule: [
      "Rule"
    ],
    scenario: [
      "Сценарий"
    ],
    scenarioOutline: [
      "Сценарийның төзелеше"
    ],
    then: [
      "* ",
      "Нәтиҗәдә "
    ],
    when: [
      "* ",
      "Әгәр "
    ]
  },
  uk: {
    and: [
      "* ",
      "І ",
      "А також ",
      "Та "
    ],
    background: [
      "Передумова"
    ],
    but: [
      "* ",
      "Але "
    ],
    examples: [
      "Приклади"
    ],
    feature: [
      "Функціонал"
    ],
    given: [
      "* ",
      "Припустимо ",
      "Припустимо, що ",
      "Нехай ",
      "Дано "
    ],
    name: "Ukrainian",
    native: "Українська",
    rule: [
      "Rule"
    ],
    scenario: [
      "Приклад",
      "Сценарій"
    ],
    scenarioOutline: [
      "Структура сценарію"
    ],
    then: [
      "* ",
      "То ",
      "Тоді "
    ],
    when: [
      "* ",
      "Якщо ",
      "Коли "
    ]
  },
  ur: {
    and: [
      "* ",
      "اور "
    ],
    background: [
      "پس منظر"
    ],
    but: [
      "* ",
      "لیکن "
    ],
    examples: [
      "مثالیں"
    ],
    feature: [
      "صلاحیت",
      "کاروبار کی ضرورت",
      "خصوصیت"
    ],
    given: [
      "* ",
      "اگر ",
      "بالفرض ",
      "فرض کیا "
    ],
    name: "Urdu",
    native: "اردو",
    rule: [
      "Rule"
    ],
    scenario: [
      "منظرنامہ"
    ],
    scenarioOutline: [
      "منظر نامے کا خاکہ"
    ],
    then: [
      "* ",
      "پھر ",
      "تب "
    ],
    when: [
      "* ",
      "جب "
    ]
  },
  uz: {
    and: [
      "* ",
      "Ва "
    ],
    background: [
      "Тарих"
    ],
    but: [
      "* ",
      "Лекин ",
      "Бирок ",
      "Аммо "
    ],
    examples: [
      "Мисоллар"
    ],
    feature: [
      "Функционал"
    ],
    given: [
      "* ",
      "Belgilangan "
    ],
    name: "Uzbek",
    native: "Узбекча",
    rule: [
      "Rule"
    ],
    scenario: [
      "Сценарий"
    ],
    scenarioOutline: [
      "Сценарий структураси"
    ],
    then: [
      "* ",
      "Унда "
    ],
    when: [
      "* ",
      "Агар "
    ]
  },
  vi: {
    and: [
      "* ",
      "Và "
    ],
    background: [
      "Bối cảnh"
    ],
    but: [
      "* ",
      "Nhưng "
    ],
    examples: [
      "Dữ liệu"
    ],
    feature: [
      "Tính năng"
    ],
    given: [
      "* ",
      "Biết ",
      "Cho "
    ],
    name: "Vietnamese",
    native: "Tiếng Việt",
    rule: [
      "Quy tắc"
    ],
    scenario: [
      "Tình huống",
      "Kịch bản"
    ],
    scenarioOutline: [
      "Khung tình huống",
      "Khung kịch bản"
    ],
    then: [
      "* ",
      "Thì "
    ],
    when: [
      "* ",
      "Khi "
    ]
  },
  "zh-CN": {
    and: [
      "* ",
      "而且",
      "并且",
      "同时"
    ],
    background: [
      "背景"
    ],
    but: [
      "* ",
      "但是"
    ],
    examples: [
      "例子"
    ],
    feature: [
      "功能"
    ],
    given: [
      "* ",
      "假如",
      "假设",
      "假定"
    ],
    name: "Chinese simplified",
    native: "简体中文",
    rule: [
      "Rule",
      "规则"
    ],
    scenario: [
      "场景",
      "剧本"
    ],
    scenarioOutline: [
      "场景大纲",
      "剧本大纲"
    ],
    then: [
      "* ",
      "那么"
    ],
    when: [
      "* ",
      "当"
    ]
  },
  ml: {
    and: [
      "* ",
      "ഒപ്പം"
    ],
    background: [
      "പശ്ചാത്തലം"
    ],
    but: [
      "* ",
      "പക്ഷേ"
    ],
    examples: [
      "ഉദാഹരണങ്ങൾ"
    ],
    feature: [
      "സവിശേഷത"
    ],
    given: [
      "* ",
      "നൽകിയത്"
    ],
    name: "Malayalam",
    native: "മലയാളം",
    rule: [
      "നിയമം"
    ],
    scenario: [
      "രംഗം"
    ],
    scenarioOutline: [
      "സാഹചര്യത്തിന്റെ രൂപരേഖ"
    ],
    then: [
      "* ",
      "പിന്നെ"
    ],
    when: [
      "എപ്പോൾ"
    ]
  },
  "zh-TW": {
    and: [
      "* ",
      "而且",
      "並且",
      "同時"
    ],
    background: [
      "背景"
    ],
    but: [
      "* ",
      "但是"
    ],
    examples: [
      "例子"
    ],
    feature: [
      "功能"
    ],
    given: [
      "* ",
      "假如",
      "假設",
      "假定"
    ],
    name: "Chinese traditional",
    native: "繁體中文",
    rule: [
      "Rule"
    ],
    scenario: [
      "場景",
      "劇本"
    ],
    scenarioOutline: [
      "場景大綱",
      "劇本大綱"
    ],
    then: [
      "* ",
      "那麼"
    ],
    when: [
      "* ",
      "當"
    ]
  },
  mr: {
    and: [
      "* ",
      "आणि ",
      "तसेच "
    ],
    background: [
      "पार्श्वभूमी"
    ],
    but: [
      "* ",
      "पण ",
      "परंतु "
    ],
    examples: [
      "उदाहरण"
    ],
    feature: [
      "वैशिष्ट्य",
      "सुविधा"
    ],
    given: [
      "* ",
      "जर",
      "दिलेल्या प्रमाणे "
    ],
    name: "Marathi",
    native: "मराठी",
    rule: [
      "नियम"
    ],
    scenario: [
      "परिदृश्य"
    ],
    scenarioOutline: [
      "परिदृश्य रूपरेखा"
    ],
    then: [
      "* ",
      "मग ",
      "तेव्हा "
    ],
    when: [
      "* ",
      "जेव्हा "
    ]
  },
  amh: {
    and: [
      "* ",
      "እና "
    ],
    background: [
      "ቅድመ ሁኔታ",
      "መነሻ",
      "መነሻ ሀሳብ"
    ],
    but: [
      "* ",
      "ግን "
    ],
    examples: [
      "ምሳሌዎች",
      "ሁናቴዎች"
    ],
    feature: [
      "ስራ",
      "የተፈለገው ስራ",
      "የሚፈለገው ድርጊት"
    ],
    given: [
      "* ",
      "የተሰጠ "
    ],
    name: "Amharic",
    native: "አማርኛ",
    rule: [
      "ህግ"
    ],
    scenario: [
      "ምሳሌ",
      "ሁናቴ"
    ],
    scenarioOutline: [
      "ሁናቴ ዝርዝር",
      "ሁናቴ አብነት"
    ],
    then: [
      "* ",
      "ከዚያ "
    ],
    when: [
      "* ",
      "መቼ "
    ]
  }
};

// node_modules/@cucumber/gherkin/dist/GherkinClassicTokenMatcher.js
var DIALECT_DICT = gherkin_languages_default;
var LANGUAGE_PATTERN = /^\s*#\s*language\s*:\s*([a-zA-Z\-_]+)\s*$/;
function addKeywordTypeMappings(h, keywords, keywordType) {
  for (const k of keywords) {
    if (!(k in h)) {
      h[k] = [];
    }
    h[k].push(keywordType);
  }
}
var GherkinClassicTokenMatcher = class {
  defaultDialectName;
  dialect;
  dialectName;
  activeDocStringSeparator;
  indentToRemove;
  keywordTypesMap;
  sortedStepKeywords;
  constructor(defaultDialectName = "en") {
    this.defaultDialectName = defaultDialectName;
    this.reset();
  }
  changeDialect(newDialectName, location) {
    const newDialect = DIALECT_DICT[newDialectName];
    if (!newDialect) {
      throw NoSuchLanguageException.create(newDialectName, location);
    }
    this.dialectName = newDialectName;
    this.dialect = newDialect;
    this.initializeKeywordTypes();
    this.initializeSortedStepKeywords();
  }
  reset() {
    if (this.dialectName !== this.defaultDialectName) {
      this.changeDialect(this.defaultDialectName);
    }
    this.activeDocStringSeparator = null;
    this.indentToRemove = 0;
  }
  initializeKeywordTypes() {
    this.keywordTypesMap = {};
    addKeywordTypeMappings(this.keywordTypesMap, this.dialect.given, StepKeywordType.CONTEXT);
    addKeywordTypeMappings(this.keywordTypesMap, this.dialect.when, StepKeywordType.ACTION);
    addKeywordTypeMappings(this.keywordTypesMap, this.dialect.then, StepKeywordType.OUTCOME);
    addKeywordTypeMappings(this.keywordTypesMap, [].concat(this.dialect.and).concat(this.dialect.but), StepKeywordType.CONJUNCTION);
  }
  initializeSortedStepKeywords() {
    this.sortedStepKeywords = [].concat(this.dialect.given).concat(this.dialect.when).concat(this.dialect.then).concat(this.dialect.and).concat(this.dialect.but).sort(compareStepKeywords);
  }
  match_TagLine(token) {
    if (token.line.startsWith("@")) {
      this.setTokenMatched(token, TokenType.TagLine, null, null, null, null, this.getTags(token.line));
      return true;
    }
    return false;
  }
  match_FeatureLine(token) {
    return this.matchTitleLine(token, TokenType.FeatureLine, this.dialect.feature);
  }
  match_ScenarioLine(token) {
    return this.matchTitleLine(token, TokenType.ScenarioLine, this.dialect.scenario) || this.matchTitleLine(token, TokenType.ScenarioLine, this.dialect.scenarioOutline);
  }
  match_BackgroundLine(token) {
    return this.matchTitleLine(token, TokenType.BackgroundLine, this.dialect.background);
  }
  match_ExamplesLine(token) {
    return this.matchTitleLine(token, TokenType.ExamplesLine, this.dialect.examples);
  }
  match_RuleLine(token) {
    return this.matchTitleLine(token, TokenType.RuleLine, this.dialect.rule);
  }
  match_TableRow(token) {
    if (token.line.startsWith("|")) {
      this.setTokenMatched(token, TokenType.TableRow, null, null, null, null, token.line.getTableCells());
      return true;
    }
    return false;
  }
  match_Empty(token) {
    if (token.line.isEmpty) {
      this.setTokenMatched(token, TokenType.Empty, null, null, 0);
      return true;
    }
    return false;
  }
  match_Comment(token) {
    if (token.line.startsWith("#")) {
      const text = token.line.getLineText(0);
      this.setTokenMatched(token, TokenType.Comment, text, null, 0);
      return true;
    }
    return false;
  }
  match_Language(token) {
    const match = token.line.trimmedLineText.match(LANGUAGE_PATTERN);
    if (match) {
      const newDialectName = match[1];
      this.setTokenMatched(token, TokenType.Language, newDialectName);
      this.changeDialect(newDialectName, token.location);
      return true;
    }
    return false;
  }
  match_DocStringSeparator(token) {
    return this.activeDocStringSeparator == null ? (
      // open
      this._match_DocStringSeparator(token, '"""', true) || this._match_DocStringSeparator(token, "```", true)
    ) : (
      // close
      this._match_DocStringSeparator(token, this.activeDocStringSeparator, false)
    );
  }
  _match_DocStringSeparator(token, separator, isOpen) {
    if (token.line.startsWith(separator)) {
      let mediaType = null;
      if (isOpen) {
        mediaType = token.line.getRestTrimmed(separator.length);
        this.activeDocStringSeparator = separator;
        this.indentToRemove = token.line.indent;
      } else {
        this.activeDocStringSeparator = null;
        this.indentToRemove = 0;
      }
      this.setTokenMatched(token, TokenType.DocStringSeparator, mediaType, separator);
      return true;
    }
    return false;
  }
  match_EOF(token) {
    if (token.isEof) {
      this.setTokenMatched(token, TokenType.EOF);
      return true;
    }
    return false;
  }
  match_StepLine(token) {
    for (const keyword of this.sortedStepKeywords) {
      if (token.line.startsWith(keyword)) {
        const title = token.line.getRestTrimmed(keyword.length);
        const keywordTypes = this.keywordTypesMap[keyword];
        let keywordType = keywordTypes[0];
        if (keywordTypes.length > 1) {
          keywordType = StepKeywordType.UNKNOWN;
        }
        this.setTokenMatched(token, TokenType.StepLine, title, keyword, null, keywordType);
        return true;
      }
    }
    return false;
  }
  match_Other(token) {
    const text = token.line.getLineText(this.indentToRemove);
    this.setTokenMatched(token, TokenType.Other, this.unescapeDocString(text), null, 0);
    return true;
  }
  getTags(line) {
    const uncommentedLine = line.trimmedLineText.split(/\s#/g, 2)[0];
    let column = line.indent + 1;
    const items2 = uncommentedLine.split("@");
    const tags = [];
    for (let i = 0; i < items2.length; i++) {
      const item = items2[i].trimRight();
      if (item.length === 0) {
        continue;
      }
      if (!item.match(/^\S+$/)) {
        throw ParserException.create("A tag may not contain whitespace", line.lineNumber, column);
      }
      const span = { column, text: `@${item}` };
      tags.push(span);
      column += countSymbols(items2[i]) + 1;
    }
    return tags;
  }
  matchTitleLine(token, tokenType, keywords) {
    for (const keyword of keywords) {
      if (token.line.startsWithTitleKeyword(keyword)) {
        const title = token.line.getRestTrimmed(keyword.length + ":".length);
        this.setTokenMatched(token, tokenType, title, keyword);
        return true;
      }
    }
    return false;
  }
  setTokenMatched(token, matchedType, text, keyword, indent, keywordType, items2) {
    token.matchedType = matchedType;
    token.matchedText = text;
    token.matchedKeyword = keyword;
    token.matchedKeywordType = keywordType;
    token.matchedIndent = typeof indent === "number" ? indent : token.line == null ? 0 : token.line.indent;
    token.matchedItems = items2 || [];
    token.location.column = token.matchedIndent + 1;
    token.matchedGherkinDialect = this.dialectName;
  }
  unescapeDocString(text) {
    if (this.activeDocStringSeparator === '"""') {
      return text.replace('\\"\\"\\"', '"""');
    }
    if (this.activeDocStringSeparator === "```") {
      return text.replace("\\`\\`\\`", "```");
    }
    return text;
  }
};

// node_modules/@cucumber/gherkin/dist/GherkinInMarkdownTokenMatcher.js
var KeywordPrefix;
(function(KeywordPrefix2) {
  KeywordPrefix2["BULLET"] = "^(\\s*[*+-]\\s*)";
  KeywordPrefix2["HEADER"] = "^(#{1,6}\\s)";
})(KeywordPrefix || (KeywordPrefix = {}));

// node_modules/@cucumber/gherkin/dist/pickles/compile.js
var pickleStepTypeFromKeyword = {
  [StepKeywordType.UNKNOWN]: PickleStepType.UNKNOWN,
  [StepKeywordType.CONTEXT]: PickleStepType.CONTEXT,
  [StepKeywordType.ACTION]: PickleStepType.ACTION,
  [StepKeywordType.OUTCOME]: PickleStepType.OUTCOME,
  [StepKeywordType.CONJUNCTION]: null
};

// gate-checker/src/gherkin.ts
function stripGherkinComments(text) {
  return text.replace(/\r\n?/g, "\n").split("\n").map((l) => /^\s*#/.test(l) ? "" : l);
}
function parse(text) {
  const parser = new Parser(
    new AstBuilder(IdGenerator_exports.incrementing()),
    new GherkinClassicTokenMatcher()
  );
  try {
    return { doc: parser.parse(text), errors: [] };
  } catch (e) {
    const err = e;
    const errors = err.errors?.length ? err.errors : [{ message: err.message ?? String(e), location: err.location }];
    return { errors };
  }
}
function scenariosOf(doc) {
  const out = [];
  const featureBg = [];
  for (const child of doc.feature?.children ?? []) {
    if (child.background) featureBg.push(...child.background.steps);
    if (child.scenario) out.push({ scenario: child.scenario, background: featureBg });
    if (child.rule) {
      const ruleBg = [...featureBg];
      for (const rc of child.rule.children) {
        if (rc.background) ruleBg.push(...rc.background.steps);
        if (rc.scenario) out.push({ scenario: rc.scenario, background: ruleBg });
      }
    }
  }
  return out;
}
function stepTypes(steps) {
  const types = [];
  let last = "Unknown";
  for (const s of steps) {
    const t = s.keywordType ?? "Unknown";
    if (t === "Conjunction") types.push(last);
    else {
      types.push(t);
      last = t;
    }
  }
  return types;
}
function featureTagDefinitions(file, text, ids, kinds) {
  const { doc } = parse(text);
  if (!doc) return null;
  const feature = doc.feature;
  if (!feature) return [];
  const totalLines = stripGherkinComments(text).length;
  const defs = [];
  const add = (tags, range) => {
    for (const t of tags) {
      const id = t.name.replace(/^@/, "");
      const kind = ids.classify(id);
      if (kind && kinds.has(kind)) defs.push({ id, kind, file, line: t.location.line, range });
    }
  };
  add(feature.tags, [1, totalLines]);
  const scenarios = scenariosOf(doc);
  const starts = scenarios.map(
    ({ scenario }) => Math.min(scenario.location.line, ...scenario.tags.map((t) => t.location.line))
  );
  scenarios.forEach(({ scenario }, i) => {
    add(scenario.tags, [
      starts[i] ?? scenario.location.line,
      (starts[i + 1] ?? totalLines + 1) - 1
    ]);
  });
  return defs;
}
function checkFeature(rule, file, text, ids) {
  const findings = [];
  const definitions = [];
  const lines = stripGherkinComments(text);
  const totalLines = lines.length;
  const err = (code, message, line) => findings.push({ code, severity: "error", message, file, line });
  for (const p of findPlaceholders(lines)) {
    err("placeholder.remaining", `記入欄 ${p.text} が残っています`, p.line);
  }
  const { doc, errors } = parse(text);
  if (!doc) {
    for (const e of errors)
      err("gherkin.syntax", `Gherkin の構文エラー: ${e.message}`, e.location?.line);
    return { broken: true, findings, definitions, lines };
  }
  const feature = doc.feature;
  if (!feature) {
    err("gherkin.feature.missing", "Feature がありません");
    return { broken: false, findings, definitions, lines };
  }
  const tagIds = (tags, kind) => tags.map((t) => ({ id: t.name.replace(/^@/, ""), line: t.location.line })).filter((t) => ids.classify(t.id) === kind);
  const storyTags = tagIds(feature.tags, rule.featureIdKind);
  let storyId;
  if (storyTags.length !== 1) {
    err(
      "gherkin.feature.tag",
      `Feature に ${rule.featureIdKind} の ID タグがちょうど 1 つ必要です（${storyTags.length} 個）`,
      feature.location.line
    );
  } else {
    const tag = storyTags[0];
    storyId = tag.id;
    definitions.push({
      id: tag.id,
      kind: rule.featureIdKind,
      file,
      line: tag.line,
      range: [1, totalLines]
    });
    const name = basename2(file).replace(/\.feature$/, "");
    if (rule.fileNameMatchesId && name !== storyId) {
      err(
        "gherkin.filename",
        `ファイル名 ${name}.feature が Feature の ID ${storyId} と一致しません`
      );
    }
  }
  const scenarios = scenariosOf(doc);
  if (scenarios.length < (rule.minScenarios ?? 1)) {
    err(
      "gherkin.scenarios.min",
      `受け入れ条件（Scenario）が ${rule.minScenarios ?? 1} 件以上必要です（${scenarios.length} 件）`,
      feature.location.line
    );
  }
  const starts = scenarios.map(
    ({ scenario }) => Math.min(scenario.location.line, ...scenario.tags.map((t) => t.location.line))
  );
  scenarios.forEach(({ scenario, background }, i) => {
    const label = `Scenario「${scenario.name}」`;
    const acTags = tagIds(scenario.tags, rule.scenarioIdKind);
    if (acTags.length !== 1) {
      err(
        "gherkin.scenario.tag",
        `${label} に ${rule.scenarioIdKind} の ID タグがちょうど 1 つ必要です（${acTags.length} 個）`,
        scenario.location.line
      );
    } else {
      const tag = acTags[0];
      if (storyId && !tag.id.startsWith(`${storyId}-`)) {
        err(
          "gherkin.scenario.tag",
          `${label} の ID ${tag.id} が Feature の ID ${storyId} に対応しません`,
          tag.line
        );
      }
      const end = (starts[i + 1] ?? totalLines + 1) - 1;
      definitions.push({
        id: tag.id,
        kind: rule.scenarioIdKind,
        file,
        line: tag.line,
        range: [starts[i] ?? scenario.location.line, end]
      });
    }
    const types = /* @__PURE__ */ new Set([...stepTypes(background), ...stepTypes(scenario.steps)]);
    const missing = (rule.requireStepTypes ?? []).filter((t) => !types.has(t));
    if (missing.length > 0) {
      const names = {
        Context: "Given",
        Action: "When",
        Outcome: "Then"
      };
      err(
        "gherkin.scenario.steps",
        `${label} に ${missing.map((m) => names[m] ?? m).join(" / ")} のステップがありません`,
        scenario.location.line
      );
    }
  });
  return { broken: false, findings, definitions, lines };
}

// gate-checker/src/ids.ts
var IdClassifier = class {
  #kinds;
  tokenPattern;
  constructor(config) {
    this.#kinds = Object.entries(config.kinds).map(([k, v]) => [k, new RegExp(v.pattern)]);
    const prefixes = [...config.prefixes].sort((a, b) => b.length - a.length).join("|");
    this.tokenPattern = new RegExp(
      `(?<![A-Za-z0-9_])(?:${prefixes})-[0-9][0-9A-Za-z]*(?:-[0-9A-Za-z]+)*`,
      "g"
    );
  }
  classify(id) {
    for (const [kind, re] of this.#kinds) if (re.test(id)) return kind;
    return null;
  }
  tokens(file, lines) {
    const found = [];
    lines.forEach((text, i) => {
      for (const m of text.matchAll(this.tokenPattern)) {
        found.push({
          id: m[0],
          kind: this.classify(m[0]),
          file,
          line: i + 1,
          column: (m.index ?? 0) + 1
        });
      }
    });
    return found;
  }
};
function markdownDefinitions(file, doc, tokens, kinds) {
  const defs = [];
  const firstToken = (line) => tokens.filter((t) => t.line === line).sort((a, b) => a.column - b.column)[0];
  for (const h of doc.headings) {
    const t = firstToken(h.line);
    if (!t?.kind || !kinds.has(t.kind)) continue;
    if (!new RegExp(`^${t.id}(?:[:：\\s]|$)`).test(h.text)) continue;
    const s = sectionOf(doc, h);
    defs.push({ id: t.id, kind: t.kind, file, line: h.line, range: [h.line, s.endLine] });
  }
  for (const table of parseTables(doc)) {
    if (table.header[0] !== "ID") continue;
    for (const row of table.rows) {
      const t = firstToken(row.line);
      if (!t?.kind || !kinds.has(t.kind) || row.cells[0] !== t.id) continue;
      defs.push({ id: t.id, kind: t.kind, file, line: row.line, range: [row.line, row.line] });
    }
  }
  return defs;
}
var isDefinitionToken = (t, defs) => defs.some((d) => d.file === t.file && d.line === t.line && d.id === t.id);

// gate-checker/src/inputs.ts
import { chmodSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join as join2, posix as posix4 } from "node:path";
var PINS = "固定する参照先";
var HISTORY = "更新履歴";
var PIN_COLUMNS = ["入力", "リポジトリ", "パス", "コミット", "判定記録", "参照する ID"];
var HISTORY_COLUMNS = ["日付", "入力", "旧コミット", "新コミット", "理由（Issue）"];
var HANDOFF = { section: "引き渡し物", column: "パス" };
var REPO = /^[A-Za-z0-9][A-Za-z0-9_.-]*\/[A-Za-z0-9][A-Za-z0-9_.-]*$/;
var COMMIT = /^[0-9a-f]{40}$/;
var GATE_ID = /^GATE-([1-9]|1[0-2])$/;
function inputsArtifact(rule) {
  return {
    id: rule.subitem,
    title: "入力記録",
    subitem: rule.subitem,
    path: rule.path,
    template: rule.template,
    sections: [PINS, HISTORY],
    tables: [
      { section: PINS, columns: PIN_COLUMNS, nonEmpty: PIN_COLUMNS },
      { section: HISTORY, columns: HISTORY_COLUMNS, nonEmpty: HISTORY_COLUMNS }
    ]
  };
}
function readInputRows(root, path) {
  if (!exists(root, path)) return null;
  const doc = parseMarkdown(readText(root, path));
  const section = findSection(doc, PINS);
  const table = section ? parseTables(doc, section).find((t) => PIN_COLUMNS.every((c) => t.header.includes(c))) : void 0;
  if (!table) return [];
  const cell = (cells, name) => unquoteCell(cells[table.header.indexOf(name)] ?? "");
  return table.rows.map((r) => ({
    input: cell(r.cells, "入力"),
    repo: cell(r.cells, "リポジトリ"),
    path: cell(r.cells, "パス"),
    commit: cell(r.cells, "コミット"),
    record: cell(r.cells, "判定記録"),
    refs: cell(r.cells, "参照する ID"),
    line: r.line
  }));
}
function normalizePath(p) {
  if (p === "." || p === "./") return ".";
  if (p === "" || /^[/:]/.test(p) || /^[A-Za-z]:/.test(p) || p.includes("\\")) return null;
  const n = posix4.normalize(p);
  if (n === ".." || n.startsWith("../")) return null;
  return n.endsWith("/") && n !== "/" ? n.slice(0, -1) : n;
}
function loadInputs(root, rules, options) {
  const state = { top: null, records: [], docs: [], names: [] };
  const inputs = rules.inputs ?? [];
  if (inputs.length === 0) return state;
  const top = options.top === void 0 ? gitTop(root) : options.top;
  state.top = top;
  const fetched = /* @__PURE__ */ new Map();
  const docKeys = /* @__PURE__ */ new Map();
  const wanted = /* @__PURE__ */ new Map();
  for (const rule of inputs) {
    const rows = readInputRows(root, rule.path);
    const findings = [];
    const record = { rule, rows: null, findings };
    state.records.push(record);
    if (rows === null) continue;
    const err = (code, message, line) => findings.push({ code, severity: "error", message, file: rule.path, line });
    state.names.push(...rows.map((r) => r.input).filter((n) => n !== ""));
    for (const name of rule.required) {
      if (!rows.some((r) => r.input === name)) {
        err("inputs.required.missing", `「入力」に「${name}」がありません`);
      }
    }
    const commitOf = /* @__PURE__ */ new Map();
    record.rows = rows.map((row) => {
      const st = { row, available: false, path: normalizePath(row.path) };
      let ok = true;
      if (!REPO.test(row.repo) || row.repo.includes("..")) {
        if (row.repo !== "")
          err(
            "inputs.repo.format",
            `リポジトリ「${row.repo}」が「組織/リポジトリ」の形ではありません`,
            row.line
          );
        ok = false;
      }
      if (!COMMIT.test(row.commit)) {
        if (row.commit !== "")
          err(
            "inputs.commit.format",
            `コミット「${row.commit}」が 40 桁の 16 進数ではありません`,
            row.line
          );
        ok = false;
      } else if (ok) {
        const prev = commitOf.get(row.repo);
        if (prev && prev.commit !== row.commit) {
          err(
            "inputs.commit.mismatch",
            `${row.repo} の行でコミットが違います（${prev.commit.slice(0, 7)} と ${row.commit.slice(0, 7)}）`,
            row.line
          );
        } else commitOf.set(row.repo, row);
      }
      if (st.path === null && row.path !== "") {
        err(
          "inputs.path.format",
          `パス「${row.path}」はリポジトリの中の相対パスではありません`,
          row.line
        );
      }
      if (!GATE_ID.test(row.record) && row.record !== "") {
        err(
          "inputs.record.format",
          `判定記録「${row.record}」が GATE-<段階番号> の形ではありません`,
          row.line
        );
      }
      if (!ok) return st;
      if (top === null) return st;
      const key = `${row.repo}@${row.commit}`;
      if (!fetched.has(key)) fetched.set(key, ensureCommit(top, row.repo, row.commit));
      const error = fetched.get(key);
      if (error !== void 0) {
        err(
          "inputs.fetch.failed",
          `${row.repo} のコミット ${row.commit.slice(0, 7)} を取得できません（${error}）`,
          row.line
        );
        return st;
      }
      st.available = true;
      return st;
    });
    if (top === null && rows.length > 0) {
      err("inputs.git", "対象が git の作業ツリーではないため、固定先を取得できません");
    }
    for (const st of record.rows) {
      if (!st.available || top === null) continue;
      const { row } = st;
      if (st.path !== null) {
        const entries = listTree(top, row.commit, st.path);
        if (!entries || entries.length === 0) {
          err(
            "inputs.path.missing",
            `パス ${row.path} が ${row.repo} のコミット ${row.commit.slice(0, 7)} にありません`,
            row.line
          );
        } else {
          for (const e of entries) {
            if (e.type === "blob" && matchesAny(e.path, options.files)) {
              wanted.set(`${row.repo}@${row.commit}:${e.path}`, {
                repo: row.repo,
                commit: row.commit,
                path: e.path,
                inRows: true
              });
            }
          }
        }
      }
      const gate = GATE_ID.exec(row.record);
      if (!gate) continue;
      const recordPath = `gates/gate-${gate[1]}.md`;
      const blob = readBlobs(top, row.commit, [recordPath]).get(recordPath);
      if (!blob) {
        err(
          "inputs.record.missing",
          `判定記録 ${recordPath} が ${row.repo} のコミット ${row.commit.slice(0, 7)} にありません`,
          row.line
        );
        continue;
      }
      const text = blob.toString("utf8");
      const key = `${row.repo}@${row.commit}:${recordPath}`;
      if (!wanted.has(key))
        wanted.set(key, { repo: row.repo, commit: row.commit, path: recordPath, inRows: false });
      docKeys.set(key, fixedDoc(row.repo, row.commit, recordPath, text, false));
      const doc = parseMarkdown(text);
      const decision = findFields(doc, options.record.decisionKey)[0]?.value ?? "";
      if (!options.record.decisionsRequiringPass.includes(decision)) {
        err(
          "inputs.record.decision",
          `${row.record} の判定が「${decision || "（なし）"}」です（${options.record.decisionsRequiringPass.join("・")} が必要）`,
          row.line
        );
      }
      const section = findSection(doc, HANDOFF.section);
      const table = section ? parseTables(doc, section).find((t) => t.header.includes(HANDOFF.column)) : void 0;
      const ci = table?.header.indexOf(HANDOFF.column) ?? -1;
      const handed = (table?.rows ?? []).map((r) => normalizePath(unquoteCell(r.cells[ci] ?? "")));
      if (st.path !== null && !handed.includes(st.path)) {
        err(
          "inputs.record.handoff",
          `${row.record} の「引き渡し物」にパス ${row.path} がありません`,
          row.line
        );
      }
    }
  }
  const byCommit = /* @__PURE__ */ new Map();
  for (const [key, w] of wanted) {
    if (docKeys.has(key)) {
      const d = docKeys.get(key);
      if (d && w.inRows) d.inRows = true;
      continue;
    }
    const k = `${w.repo}@${w.commit}`;
    const g = byCommit.get(k) ?? { repo: w.repo, commit: w.commit, paths: [] };
    g.paths.push(w.path);
    byCommit.set(k, g);
  }
  if (top !== null) {
    for (const g of byCommit.values()) {
      const blobs = readBlobs(top, g.commit, g.paths);
      for (const [path, buf] of blobs) {
        docKeys.set(
          `${g.repo}@${g.commit}:${path}`,
          fixedDoc(g.repo, g.commit, path, buf.toString("utf8"), true)
        );
      }
    }
  }
  state.docs = [...docKeys.values()];
  return state;
}
function fixedDoc(repo, commit, path, text, inRows) {
  return { repo, commit, path, label: `${repo}@${commit.slice(0, 7)}:${path}`, text, inRows };
}
function checkInputs(root, record, state, ids, isFixedResolved, options) {
  const { rule } = record;
  const result = checkArtifact(root, inputsArtifact(rule), "inputs");
  result.findings.push(...record.findings);
  const file = rule.path;
  const rows = record.rows ?? [];
  for (const st of rows) {
    if (!st.available || st.row.refs === "なし") continue;
    for (const t of ids.tokens(file, [st.row.refs])) {
      if (t.kind !== null && !isFixedResolved(t.id)) {
        result.findings.push({
          code: "inputs.ids.unresolved",
          severity: "error",
          message: `参照する ID ${t.id} が固定先の定義にありません`,
          file,
          line: st.row.line
        });
      }
    }
  }
  if (options.detectUpdates && state.top !== null) {
    const top = state.top;
    const byRepo = /* @__PURE__ */ new Map();
    for (const st of rows) {
      if (st.available) byRepo.set(st.row.repo, [...byRepo.get(st.row.repo) ?? [], st]);
    }
    for (const [repo, list] of byRepo) {
      const main2 = fetchMain(top, repo);
      const first = list[0];
      if (!main2.commit || !first) {
        result.findings.push({
          code: "inputs.main.unavailable",
          severity: "warning",
          message: `${repo} の main を取得できないため、固定先の更新を確かめられません（${main2.error ?? ""}）`,
          file,
          line: first?.row.line
        });
        continue;
      }
      for (const st of list) {
        if (st.path === null) continue;
        const changed = changedCommits(top, st.row.commit, main2.commit, [st.path]);
        if (changed && changed.length > 0) {
          result.findings.push({
            code: "inputs.updated",
            severity: "warning",
            message: `${st.row.input}（${repo} の ${st.row.path}）が、固定したコミットの後に main で変わっています（${changed.length} 件。最新: ${changed[0]}）`,
            file,
            line: st.row.line
          });
        }
      }
    }
  }
  return finalize(result);
}
function exportInputs(root, rules, outDir) {
  const out = { exported: [], errors: [] };
  const top = gitTop(root);
  if (top === null) {
    out.errors.push("対象が git の作業ツリーではないため、固定先を取得できません");
    return out;
  }
  for (const rule of rules.inputs ?? []) {
    const rows = readInputRows(root, rule.path);
    if (rows === null) {
      out.errors.push(`入力記録 ${rule.path} がありません`);
      continue;
    }
    const stageDir = (rule.subitem.split("-")[0] ?? "").padStart(2, "0");
    const groups = /* @__PURE__ */ new Map();
    for (const row of rows) {
      const path = normalizePath(row.path);
      if (!REPO.test(row.repo) || row.repo.includes("..") || !COMMIT.test(row.commit) || path === null) {
        out.errors.push(
          `${rule.path}:${row.line}: リポジトリ・コミット・パスの形が正しくありません（${row.input}）`
        );
        continue;
      }
      const g = groups.get(row.repo) ?? { commit: row.commit, paths: [] };
      if (g.commit !== row.commit) {
        out.errors.push(`${rule.path}:${row.line}: ${row.repo} の行でコミットが違います`);
        continue;
      }
      g.paths.push(path);
      groups.set(row.repo, g);
    }
    for (const [repo, g] of groups) {
      const error = ensureCommit(top, repo, g.commit);
      if (error !== void 0) {
        out.errors.push(`${repo} のコミット ${g.commit.slice(0, 7)} を取得できません（${error}）`);
        continue;
      }
      const entries = /* @__PURE__ */ new Map();
      for (const p of g.paths) {
        const list = listTree(top, g.commit, p);
        if (!list || list.length === 0)
          out.errors.push(`パス ${p} が ${repo} のコミット ${g.commit.slice(0, 7)} にありません`);
        for (const e of list ?? []) if (e.type === "blob") entries.set(e.path, e);
      }
      const name = repo.split("/")[1] ?? repo;
      const dest = join2(outDir, stageDir, name);
      rmSync(dest, { recursive: true, force: true });
      const blobs = readBlobs(top, g.commit, [...entries.keys()]);
      for (const [path, buf] of blobs) {
        const target = join2(dest, ...path.split("/"));
        mkdirSync(dirname(target), { recursive: true });
        writeFileSync(target, buf);
        if (entries.get(path)?.mode === "100755") chmodSync(target, 493);
      }
      out.exported.push({ dir: dest, repo, commit: g.commit, files: blobs.size });
    }
  }
  return out;
}

// gate-checker/src/openapi.ts
var import_yaml2 = __toESM(require_dist(), 1);
var METHODS = ["get", "put", "post", "delete", "options", "head", "patch", "trace"];
var ID_KEY = "x-ccsdd-id";
var REFS_KEY = "x-ccsdd-refs";
function parseOpenApi(file, text, ids) {
  const lc = new import_yaml2.LineCounter();
  const doc = (0, import_yaml2.parseDocument)(text, { lineCounter: lc, uniqueKeys: true, prettyErrors: false });
  const lineOf = (offset) => lc.linePos(offset).line;
  const errors = doc.errors.map((e) => ({ message: e.message, line: lineOf(e.pos[0]) }));
  const operations = [];
  const tokens = [];
  if (errors.length > 0) return { errors, operations, tokens };
  const idsIn = (node) => {
    const scalars = [];
    const walk = (n) => {
      if ((0, import_yaml2.isScalar)(n)) scalars.push(n);
      else if ((0, import_yaml2.isSeq)(n)) for (const item of n.items) walk(item);
    };
    walk(node);
    const found = [];
    for (const s of scalars) {
      if (typeof s.value !== "string" || !s.range) continue;
      const pos = lc.linePos(s.range[0]);
      for (const t of ids.tokens(file, [String(s.value)])) {
        found.push({ ...t, line: pos.line, column: pos.col + t.column - 1 });
      }
    }
    return found;
  };
  const paths = (0, import_yaml2.isMap)(doc.contents) ? doc.contents.get("paths", true) : void 0;
  if ((0, import_yaml2.isMap)(paths)) {
    for (const pathPair of paths.items) {
      const pathItem = pathPair.value;
      if (!(0, import_yaml2.isMap)(pathItem)) continue;
      for (const opPair of pathItem.items) {
        const method = (0, import_yaml2.isScalar)(opPair.key) ? String(opPair.key.value) : "";
        const op = opPair.value;
        if (!METHODS.includes(method) || !(0, import_yaml2.isMap)(op)) continue;
        const keyRange = opPair.key?.range;
        const start = keyRange ? lineOf(keyRange[0]) : op.range ? lineOf(op.range[0]) : 1;
        const end = op.range ? lineOf(Math.max(op.range[0], op.range[1] - 1)) : start;
        const idNode = op.get(ID_KEY, true);
        const refsNode = op.get(REFS_KEY, true);
        const opIds = op.has(ID_KEY) ? idsIn(idNode) : null;
        const opRefs = op.has(REFS_KEY) ? idsIn(refsNode) : null;
        tokens.push(...opIds ?? [], ...opRefs ?? []);
        const pathName = (0, import_yaml2.isScalar)(pathPair.key) ? String(pathPair.key.value) : "?";
        const responsesNode = op.get("responses", true);
        const responses = (0, import_yaml2.isMap)(responsesNode) ? responsesNode.items.flatMap((p) => (0, import_yaml2.isScalar)(p.key) ? [String(p.key.value)] : []) : [];
        operations.push({
          label: `${method.toUpperCase()} ${pathName}`,
          line: start,
          endLine: end,
          ids: opIds,
          refs: opRefs,
          responses
        });
      }
    }
  }
  return { errors, operations, tokens };
}
function openApiDefinitions(file, doc, kinds) {
  const defs = [];
  for (const op of doc.operations) {
    for (const t of op.ids ?? []) {
      if (t.kind && kinds.has(t.kind)) {
        defs.push({ id: t.id, kind: t.kind, file, line: t.line, range: [op.line, op.endLine] });
      }
    }
  }
  return defs;
}
function checkOpenApi(rule, text, ids) {
  const file = rule.path;
  const findings = [];
  const err = (code, message, line) => findings.push({ code, severity: "error", message, file, line });
  const result = {
    id: `openapi:${rule.id}`,
    title: `${rule.subitem} ${rule.title}`,
    subitem: rule.subitem,
    target: file,
    status: "pass",
    findings
  };
  if (text === void 0) {
    err("file.missing", `${rule.title}（${file}）がありません`);
    return finalize(result);
  }
  for (const p of findPlaceholders(text.replace(/\r\n?/g, "\n").split("\n"))) {
    err("placeholder.remaining", `記入欄 ${p.text} が残っています`, p.line);
  }
  const doc = parseOpenApi(file, text, ids);
  for (const e of doc.errors) err("yaml.syntax", `YAML の構文エラー: ${e.message}`, e.line);
  for (const op of doc.operations) {
    const own = (op.ids ?? []).filter((t) => t.kind === rule.idKind);
    if (op.ids === null) {
      err("openapi.id.missing", `操作 ${op.label} に ${ID_KEY} がありません`, op.line);
    } else if (own.length !== 1 || op.ids.length !== 1) {
      err(
        "openapi.id.count",
        `操作 ${op.label} の ${ID_KEY} に ${rule.idKind} の ID がちょうど 1 つ必要です（${op.ids.map((t) => t.id).join(", ") || "なし"}）`,
        op.ids[0]?.line ?? op.line
      );
    }
    const refs = (op.refs ?? []).filter((t) => t.kind !== null && rule.refKinds.includes(t.kind));
    if (refs.length === 0) {
      err(
        "openapi.refs.missing",
        `操作 ${op.label} の ${REFS_KEY} に ${rule.refKinds.join(" / ")} の ID が 1 つ以上必要です`,
        op.refs?.[0]?.line ?? op.line
      );
    }
    for (const status of rule.requiredResponses ?? []) {
      if (!op.responses.includes(status)) {
        err(
          "openapi.response.missing",
          `操作 ${op.label} の responses に ${status} がありません`,
          op.line
        );
      }
    }
  }
  return finalize(result);
}

// gate-checker/src/release.ts
var import_yaml3 = __toESM(require_dist(), 1);
var isPlaceholder2 = (v) => /\{\{[^{}]*\}\}/.test(v);
var items = (v) => v.replace(/`/g, "").split(/[、,，\s]+/).filter((x) => x !== "");
var sameSet = (a, b) => a.size === b.size && [...a].every((x) => b.has(x));
var shown = (s) => [...s].sort().join("、") || "なし";
function cellIn(doc, ref) {
  const table = tableWith(doc, ref.section, [ref.key.column, ref.column]);
  if (!table) return void 0;
  const ki = table.header.indexOf(ref.key.column);
  const vi = table.header.indexOf(ref.column);
  const row = table.rows.find((r) => unquoteCell(r.cells[ki] ?? "") === ref.key.equals);
  return row ? unquoteCell(row.cells[vi] ?? "") : void 0;
}
var isObject2 = (v) => typeof v === "object" && v !== null && !Array.isArray(v);
function readWorkflow(text) {
  let data;
  try {
    data = (0, import_yaml3.parse)(text);
  } catch (e) {
    return { error: String(e instanceof Error ? e.message : e).split("\n")[0] ?? "" };
  }
  if (!isObject2(data)) return { error: "YAML の最上位がマップではありません" };
  const on = data.on;
  const dispatch = on === "workflow_dispatch" || Array.isArray(on) && on.includes("workflow_dispatch") || isObject2(on) && "workflow_dispatch" in on;
  const wd = isObject2(on) ? on.workflow_dispatch : void 0;
  const inputs = new Set(isObject2(wd) && isObject2(wd.inputs) ? Object.keys(wd.inputs) : []);
  const jobs = isObject2(data.jobs) ? data.jobs : {};
  const environmentJobs = new Set(
    Object.entries(jobs).filter(([, j]) => isObject2(j) && j.environment !== void 0 && j.environment !== null).map(([name]) => name)
  );
  return { dispatch, inputs, jobs: new Set(Object.keys(jobs)), environmentJobs };
}
function checkWorkflow(root, rule) {
  const findings = [];
  const result = {
    id: `workflow:${rule.id}`,
    title: `${rule.subitem} ${rule.title}`,
    subitem: rule.subitem,
    target: rule.file,
    status: "pass",
    findings
  };
  const c = rule.columns;
  const table = exists(root, rule.file) ? tableWith(parseMarkdown(readText(root, rule.file)), rule.section, [
    c.operation,
    c.workflow,
    c.inputs,
    c.job
  ]) : void 0;
  if (!table) {
    result.status = "skip";
    result.reason = `${rule.file} の節「${rule.section}」の表が無い`;
    return result;
  }
  const err = (code, message, line) => findings.push({ code, severity: "error", message, file: rule.file, line });
  const col = (row, name) => unquoteCell(row.cells[table.header.indexOf(name)] ?? "");
  const known = new Set(
    (readColumn(root, rule.workflowFrom) ?? []).flatMap(
      (v) => [...v.matchAll(/[^\s`'"（）()、,，]+\.ya?ml/g)].map((m) => m[0])
    )
  );
  const ops = rule.operations;
  const rows = table.rows.map((r) => ({
    op: col(r, c.operation),
    workflow: col(r, c.workflow),
    inputs: col(r, c.inputs),
    job: col(r, c.job),
    line: r.line
  }));
  if (rows.some((r) => [r.op, r.workflow, r.inputs, r.job].some(isPlaceholder2))) {
    return finalize(result);
  }
  for (const [op, name] of [
    [ops.dispatch, "起動"],
    [ops.smoke, "疎通"]
  ]) {
    if (!rows.some((r) => r.op === op)) {
      err(
        "workflow.step.missing",
        `節「${rule.section}」の表に、${c.operation}が「${op}」の行（${name}）がありません`,
        table.line
      );
    }
  }
  const byWorkflow = /* @__PURE__ */ new Map();
  for (const r of rows) {
    if (r.workflow === "" || r.workflow === "—") continue;
    if (known.size > 0 && !known.has(r.workflow)) {
      err(
        "workflow.path",
        `節「${rule.section}」の表の${c.workflow}「${r.workflow}」が、${rule.workflowFrom.file} の「${rule.workflowFrom.column}」の workflow（${shown(known)}）にありません`,
        r.line
      );
    }
    byWorkflow.set(r.workflow, [...byWorkflow.get(r.workflow) ?? [], r]);
  }
  const envValue = rule.environment ? readCellFile(root, rule.environment.cell) : void 0;
  for (const [path, list] of byWorkflow) {
    const first = list[0]?.line;
    if (!exists(root, path)) {
      err("workflow.missing", `workflow ${path} がありません`, first);
      continue;
    }
    const wf = readWorkflow(readText(root, path));
    if ("error" in wf) {
      err("workflow.parse", `workflow ${path} を YAML として読めません（${wf.error}）`, first);
      continue;
    }
    for (const r of list.filter((x) => x.op === ops.dispatch)) {
      if (!wf.dispatch) {
        err("workflow.dispatch", `workflow ${path} に on.workflow_dispatch がありません`, r.line);
        continue;
      }
      const given = new Map(
        items(r.inputs === "—" ? "" : r.inputs).map((x) => {
          const at = x.indexOf("=");
          return at < 0 ? [x, ""] : [x.slice(0, at), x.slice(at + 1)];
        })
      );
      if (!sameSet(new Set(given.keys()), wf.inputs)) {
        err(
          "workflow.inputs",
          `起動の行の${c.inputs}の名前（${shown(given.keys())}）が、${path} の on.workflow_dispatch.inputs（${shown(wf.inputs)}）と違います`,
          r.line
        );
      }
      const env = rule.environment;
      const value = env ? given.get(env.input) : void 0;
      if (env && value !== void 0 && envValue !== void 0 && !isPlaceholder2(envValue) && !(env.exempt ?? []).includes(envValue) && value !== envValue) {
        err(
          "workflow.environment",
          `起動の行の入力 ${env.input} の値「${value}」が、${env.cell.file} の節「${env.cell.section}」の「${env.cell.key.equals}」（${envValue}）と違います`,
          r.line
        );
      }
    }
    const approved = new Set(
      list.filter((x) => x.op === ops.approve).flatMap((x) => items(x.job === "—" ? "" : x.job))
    );
    if (!sameSet(approved, wf.environmentJobs)) {
      err(
        "workflow.approvals",
        `承認の行の${c.job}（${shown(approved)}）が、${path} の environment を持つ job（${shown(wf.environmentJobs)}）と違います`,
        first
      );
    }
    for (const r of list.filter((x) => x.op === ops.smoke)) {
      const jobs = items(r.job === "—" ? "" : r.job);
      if (jobs.length === 0) {
        err("workflow.job.missing", `疎通の行に${c.job}がありません`, r.line);
      }
      for (const j of jobs.filter((x) => !wf.jobs.has(x))) {
        err("workflow.job.missing", `疎通の行の job ${j} が ${path} にありません`, r.line);
      }
    }
  }
  return finalize(result);
}
function readCellFile(root, ref) {
  return exists(root, ref.file) ? cellIn(parseMarkdown(readText(root, ref.file)), ref) : void 0;
}
function originRepo(root) {
  const url = git(root, ["remote", "get-url", "origin"]);
  const m = url ? /github\.com[/:]([^/\s]+\/[^/\s]+?)(?:\.git)?\/?$/.exec(url) : null;
  return m?.[1];
}
function checkRelease(root, rule) {
  const findings = [];
  const result = {
    id: `release:${rule.id}`,
    title: `${rule.subitem} ${rule.title}`,
    subitem: rule.subitem,
    target: rule.file,
    status: "pass",
    findings
  };
  const skip = (reason) => {
    result.status = "skip";
    result.reason = reason;
    return result;
  };
  if (!exists(root, rule.file)) return skip("判定の後に作る成果物で、ファイルが無い");
  const table = tableWith(parseMarkdown(readText(root, rule.file)), rule.section, ["項目", "値"]);
  if (!table) return skip(`節「${rule.section}」の表が無い`);
  const value = /* @__PURE__ */ new Map();
  for (const r of table.rows) {
    const item = unquoteCell(r.cells[table.header.indexOf("項目")] ?? "");
    if (!value.has(item))
      value.set(item, { v: unquoteCell(r.cells[table.header.indexOf("値")] ?? ""), line: r.line });
  }
  const err = (code, message, line) => findings.push({ code, severity: "error", message, file: rule.file, line });
  if (rule.runUrl !== void 0) {
    const run = value.get(rule.runUrl);
    const repo = originRepo(root);
    const prefix = `https://github.com/${repo}/actions/runs/`;
    if (run && repo && !run.v.toLowerCase().startsWith(prefix.toLowerCase())) {
      err(
        "release.run.repo",
        `「${rule.runUrl}」の ${run.v} が、このリポジトリ（${repo}）の GitHub Actions の実行の URL ではありません`,
        run.line
      );
    }
  }
  const c = value.get(rule.commit);
  if (!c || !/^[0-9a-f]{40}$/.test(c.v)) return finalize(result);
  if (git(root, ["rev-parse", "--show-prefix"]) !== "") {
    return skip("git の作業ツリーのトップでないため、実施のコミットを読めない");
  }
  const commit = git(root, ["rev-parse", "--verify", "--quiet", `${c.v}^{commit}`]);
  if (commit === null || !runGit(root, ["merge-base", "--is-ancestor", commit, "HEAD"]).ok) {
    err(
      "release.commit",
      `「${rule.commit}」のコミット ${c.v} が HEAD の履歴にありません（実施の実行のコミットは main の履歴にある）`,
      c.line
    );
    return finalize(result);
  }
  const blobs = readBlobs(root, commit, [
    rule.record.path,
    ...rule.same.map((s) => s.cell.file),
    ...(rule.inputs ?? []).map((i) => i.file)
  ]);
  const docAt = (path) => {
    const b = blobs.get(path);
    return b ? parseMarkdown(b.toString("utf8")) : void 0;
  };
  const at = `実施のコミット ${c.v.slice(0, 12)}`;
  const record = docAt(rule.record.path);
  const decision = record ? findFields(record, "判定")[0]?.value ?? "" : void 0;
  if (decision === void 0) {
    err("release.record.missing", `${at}に判定記録 ${rule.record.path} がありません`, c.line);
  } else if (!rule.record.decisions.includes(decision)) {
    err(
      "release.record.decision",
      `${at}の ${rule.record.path} の判定が「${decision || "（なし）"}」です（${rule.record.decisions.join(" か ")} が必要）`,
      c.line
    );
  }
  for (const s of rule.same) {
    const mine = value.get(s.item);
    if (!mine) continue;
    const doc = docAt(s.cell.file);
    const theirs = doc ? cellIn(doc, s.cell) : void 0;
    if (theirs === void 0) {
      err(
        "release.source.missing",
        `${at}の ${s.cell.file} の節「${s.cell.section}」に「${s.cell.key.equals}」の行がありません`,
        mine.line
      );
    } else if (mine.v !== theirs) {
      err(
        "release.mismatch",
        `「${s.item}」の「${mine.v}」が、${at}の ${s.cell.file} の節「${s.cell.section}」の「${s.cell.key.equals}」（${theirs}）と違います`,
        mine.line
      );
    }
  }
  for (const i of rule.inputs ?? []) {
    const mine = value.get(i.item);
    if (!mine) continue;
    const doc = docAt(i.file);
    const pinned = doc ? cellIn(doc, {
      file: i.file,
      section: "固定する参照先",
      key: { column: "入力", equals: i.input },
      column: "コミット"
    }) : void 0;
    if (pinned === void 0) {
      err(
        "release.source.missing",
        `${at}の入力記録 ${i.file} に「${i.input}」の行がありません`,
        mine.line
      );
    } else if (mine.v !== pinned) {
      err(
        "release.mismatch",
        `「${i.item}」の「${mine.v}」が、${at}の入力記録 ${i.file} の「${i.input}」のコミット（${pinned}）と違います`,
        mine.line
      );
    }
  }
  return finalize(result);
}

// gate-checker/src/scan.ts
function readDocument(file, path, text, ids, kinds) {
  if (path.endsWith(".feature")) {
    const tokens = ids.tokens(file, stripGherkinComments(text));
    const defs = kinds.size > 0 ? featureTagDefinitions(file, text, ids, kinds) : [];
    return { tokens, definitions: defs ?? [], broken: defs === null };
  }
  if (/\.ya?ml$/.test(path)) {
    const doc = parseOpenApi(file, text, ids);
    return {
      tokens: doc.tokens,
      definitions: openApiDefinitions(file, doc, kinds),
      broken: doc.errors.length > 0
    };
  }
  if (path.endsWith(".md")) {
    const md = parseMarkdown(text);
    const tokens = ids.tokens(file, md.lines);
    const definitions = kinds.size > 0 ? markdownDefinitions(file, md, tokens, kinds) : [];
    return { tokens, definitions, md, broken: false };
  }
  return { tokens: [], definitions: [], broken: false };
}
function scanIds(root, rules, ids, features, fixed) {
  const scan = {
    tokens: [],
    allTokens: [],
    rangeTokens: [],
    definitions: [...features.definitions],
    fixedDefinitions: [],
    fixedReferences: /* @__PURE__ */ new Set(),
    docs: /* @__PURE__ */ new Map()
  };
  const local = rules.definitions.filter((d) => d.from !== "inputs");
  const remote = rules.definitions.filter((d) => d.from === "inputs");
  const kindsOf = (path, defs) => new Set(defs.filter((d) => matchesAny(path, d.files)).map((d) => d.kind));
  const scanned = globFiles(root, rules.scan);
  const scannedSet = new Set(scanned);
  for (const file of scanned) {
    const text = readText(root, file);
    const kinds = kindsOf(file, local);
    const lines = features.lines.get(file);
    if (file.endsWith(".feature") && lines) {
      const tokens = ids.tokens(file, lines);
      scan.allTokens.push(...tokens);
      if (!features.broken.has(file)) scan.tokens.push(...tokens);
      continue;
    }
    const r = readDocument(file, file, text, ids, kinds);
    scan.allTokens.push(...r.tokens);
    if (!r.broken) scan.tokens.push(...r.tokens);
    scan.definitions.push(...r.definitions);
    if (r.md) scan.docs.set(file, r.md);
  }
  scan.rangeTokens.push(...scan.tokens);
  for (const file of globFiles(
    root,
    local.flatMap((d) => d.files)
  )) {
    if (scannedSet.has(file)) continue;
    const r = readDocument(file, file, readText(root, file), ids, kindsOf(file, local));
    scan.definitions.push(...r.definitions);
    if (!r.broken) scan.rangeTokens.push(...r.tokens);
    if (r.md) scan.docs.set(file, r.md);
  }
  for (const d of fixed) {
    const kinds = kindsOf(d.path, remote);
    const r = readDocument(d.label, d.path, d.text, ids, kinds);
    scan.fixedDefinitions.push(...r.definitions);
    scan.rangeTokens.push(...r.tokens);
    if (r.md) scan.docs.set(d.label, r.md);
    if (!d.inRows) continue;
    for (const t of r.tokens) {
      if (t.kind !== null && !isDefinitionToken(t, r.definitions)) scan.fixedReferences.add(t.id);
    }
  }
  return scan;
}
var Resolver = class {
  local = /* @__PURE__ */ new Map();
  fixed = /* @__PURE__ */ new Map();
  scan;
  constructor(scan) {
    this.scan = scan;
    for (const d of scan.definitions) if (!this.local.has(d.id)) this.local.set(d.id, d);
    for (const d of scan.fixedDefinitions) if (!this.fixed.has(d.id)) this.fixed.set(d.id, d);
  }
  definition(id) {
    return this.local.get(id) ?? this.fixed.get(id);
  }
  isDefined = (id) => this.local.has(id) || this.fixed.has(id);
  isResolved = (id) => this.isDefined(id) || this.scan.fixedReferences.has(id);
  /** 固定先だけで解決できるか（入力記録の「参照する ID」） */
  isFixedResolved = (id) => this.fixed.has(id) || this.scan.fixedReferences.has(id);
  /** すべての定義（このリポジトリ、固定先の順。ID ごとに最初の 1 つ） */
  all() {
    return [
      ...this.local.values(),
      ...[...this.fixed.values()].filter((d) => !this.local.has(d.id))
    ];
  }
};

// gate-checker/src/scopes.ts
function evaluateScopes(scopes, lookup, ids, definedIds) {
  const done = /* @__PURE__ */ new Map();
  const visiting = /* @__PURE__ */ new Set();
  const evaluate = (name) => {
    const hit = done.get(name);
    if (hit) return hit;
    const rule = scopes[name];
    if (!rule) throw new ConfigError(`範囲 ${name} が scopes にありません`);
    if (visiting.has(name)) throw new ConfigError(`範囲 ${name} の定義が循環しています`);
    visiting.add(name);
    const value = rule.childrenOf !== void 0 ? children(rule, rule.childrenOf) : table(rule);
    visiting.delete(name);
    done.set(name, value);
    return value;
  };
  const children = (rule, parentName) => {
    const parent = evaluate(parentName);
    const found = definedIds.filter(
      (id) => ids.classify(id) === rule.kind && [...parent.ids].some((p) => id.startsWith(`${p}-`))
    );
    return { ids: new Set(found), problems: [...parent.problems] };
  };
  const table = (rule) => {
    const value = { ids: /* @__PURE__ */ new Set(), problems: [] };
    const file = rule.file ?? "";
    const src = lookup(file, rule.from === "inputs");
    const where = rule.from === "inputs" ? `入力記録の固定先の ${file}` : file;
    if (!src) {
      value.problems.push(`${where} がありません`);
      return value;
    }
    const section = findSection(src.doc, rule.section ?? "");
    const columns = [rule.column, rule.where?.column, rule.referencing?.column].filter(
      (c) => c !== void 0
    );
    const t = section ? parseTables(src.doc, section).find((tb) => columns.every((c) => tb.header.includes(c))) : void 0;
    if (!t && section && rule.emptyWithoutTable) return value;
    if (!t) {
      value.problems.push(
        `${src.label} の節「${rule.section}」に列 ${columns.join(" / ")} の表がありません`
      );
      return value;
    }
    const cell = (cells, column) => cells[t.header.indexOf(column)] ?? "";
    const parent = rule.referencing ? evaluate(rule.referencing.scope) : void 0;
    if (parent) value.problems.push(...parent.problems);
    for (const row of t.rows) {
      if (rule.where) {
        const v = unquoteCell(cell(row.cells, rule.where.column));
        if (rule.where.equals !== void 0 && v !== rule.where.equals) continue;
        if (rule.where.startsWith !== void 0 && !v.startsWith(rule.where.startsWith)) continue;
      }
      if (rule.referencing && parent) {
        const refs = ids.tokens(src.label, [cell(row.cells, rule.referencing.column)]);
        if (!refs.some((r) => parent.ids.has(r.id))) continue;
      }
      for (const tk of ids.tokens(src.label, [cell(row.cells, rule.column ?? "")])) {
        if (tk.kind === rule.kind) value.ids.add(tk.id);
      }
    }
    return value;
  };
  for (const name of Object.keys(scopes)) evaluate(name);
  return done;
}

// gate-checker/src/version.ts
var TOOL_NAME = "gate-checker";
var TOOL_VERSION = "0.1.0";

// gate-checker/src/run.ts
function isRegExp(p) {
  if (typeof p !== "string") return false;
  try {
    new RegExp(p, "u");
    return true;
  } catch {
    return false;
  }
}
function readJson(path) {
  if (!existsSync2(path)) throw new ConfigError(`完了条件のファイルがありません: ${path}`);
  try {
    return JSON.parse(readFileSync2(path, "utf8"));
  } catch (e) {
    throw new ConfigError(`完了条件のファイルを JSON として読めません: ${path}: ${String(e)}`);
  }
}
function validateStageKeys(rules, problems) {
  const kinds = [];
  const scopes = rules.scopes ?? {};
  for (const a of rules.artifacts ?? []) {
    if (a.path === void 0 === (a.files === void 0)) {
      problems.push(`成果物 ${a.id} に path か files のどちらか一方が必要です`);
    }
    for (const t of a.tables ?? []) {
      kinds.push(...Object.values(t.kinds ?? {}).flat(), ...t.noneKinds ?? []);
      if (t.noneKinds !== void 0 && !(t.none?.length ?? 0)) {
        problems.push(`成果物 ${a.id} の節 ${t.section} の noneKinds には none が必要です`);
      }
      if (t.lookup !== void 0) {
        const l = t.lookup;
        if (![l.column, l.section, l.key].every((v) => typeof v === "string" && v !== "")) {
          problems.push(
            `成果物 ${a.id} の節 ${t.section} の lookup に column、section、key が必要です`
          );
        }
        if (Object.keys(l.inputs ?? {}).length > 0 && !(rules.inputs?.length ?? 0)) {
          problems.push("tables[].lookup.inputs を使うとき、inputs[] が必要です");
        }
      }
      const regexes = [
        ...Object.values(t.kindsOrPatterns ?? {}).flat().map((p) => ["kindsOrPatterns", p]),
        ...Object.values(t.patterns ?? {}).flat().map((p) => ["patterns", p]),
        ...(t.rowValues ?? []).flatMap((r) => [
          ...r.pattern === void 0 ? [] : [["rowValues[].pattern", r.pattern]],
          ...r.extract === void 0 ? [] : [["rowValues[].extract", r.extract]]
        ])
      ];
      for (const ref of t.dirs?.alsoListedIn ?? []) {
        if (!ref.file || !ref.section || !ref.column) {
          problems.push(
            `成果物 ${a.id} の節 ${t.section} の dirs.alsoListedIn に file、section、column が必要です`
          );
        }
      }
      const at = `成果物 ${a.id} の節 ${t.section}`;
      if (t.inBlock !== void 0 && (!Array.isArray(t.inBlock.columns) || !t.inBlock.section)) {
        problems.push(`${at} の inBlock に columns（配列）と section が必要です`);
      }
      for (const m of t.memberOf ?? []) {
        if (!m.column || !Array.isArray(m.from) || m.from.length === 0) {
          problems.push(`${at} の memberOf[] に column と from（1 つ以上）が必要です`);
        } else if (m.from.some((r) => !r.section || !r.column)) {
          problems.push(`${at} の memberOf[].from[] に section と column が必要です`);
        }
      }
      if (t.uniqueRows !== void 0 && !(Array.isArray(t.uniqueRows) && t.uniqueRows.length > 0)) {
        problems.push(`${at} の uniqueRows は列名の配列にします`);
      }
      const e = t.expectedRows;
      if (e !== void 0 && (!Array.isArray(e.columns) || e.columns.length !== 2 || !Array.isArray(e.from) || e.from.some((f) => !f.section || !f.column || typeof f.values !== "object"))) {
        problems.push(
          `${at} の expectedRows に columns（2 つ）と from（section、column、values）が必要です`
        );
      }
      for (const r of t.refRows ?? []) {
        if (![r.column, r.idKind, r.section, r.key].every((v) => typeof v === "string" && v)) {
          problems.push(`${at} の refRows[] に column、idKind、section、key が必要です`);
        }
        kinds.push(r.idKind);
      }
      if (t.lookup?.after !== void 0) {
        const af = t.lookup.after;
        if (![af.column, af.section, af.of].every((v) => typeof v === "string" && v)) {
          problems.push(`${at} の lookup.after に column、section、of が必要です`);
        }
      }
      for (const [key, p] of regexes) {
        try {
          new RegExp(p, "u");
        } catch {
          problems.push(
            `成果物 ${a.id} の節 ${t.section} の ${key} が正規表現として読めません: ${p}`
          );
        }
      }
    }
    for (const h of a.headings ?? []) {
      if (!isRegExp(h.pattern)) {
        problems.push(
          `成果物 ${a.id} の headings[].pattern が正規表現として読めません: ${h.pattern}`
        );
      }
    }
    for (const c of a.companions ?? []) {
      const perRow = c.column !== void 0 || c.section !== void 0;
      if (typeof c.path !== "string" || c.path === "") {
        problems.push(`成果物 ${a.id} の companions[] に path が必要です`);
      } else if (perRow && (!c.section || !c.column || !c.path.includes("{id}"))) {
        problems.push(
          `成果物 ${a.id} の companions[] で行ごとに置くときは section、column と path の {id} が必要です`
        );
      } else if (!perRow && c.path.includes("{id}")) {
        problems.push(
          `成果物 ${a.id} の companions[] の path の {id} には section と column が必要です`
        );
      }
    }
  }
  for (const c of rules.coverage ?? []) {
    if (c.inHeading !== void 0 && !isRegExp(c.inHeading)) {
      problems.push(`対応の検査 ${c.id} の inHeading が正規表現として読めません: ${c.inHeading}`);
    }
    const sw = c.skipWhenNone;
    if (sw !== void 0 && !(sw.file && sw.section && Array.isArray(sw.none) && sw.none.length)) {
      problems.push(
        `対応の検査 ${c.id} の skipWhenNone に file、section、none（1 つ以上）が必要です`
      );
    }
    if (c.subitem !== void 0 && (typeof c.subitem !== "string" || c.gateOnly === true)) {
      problems.push(
        `対応の検査 ${c.id} の subitem は小項目の文字列で、gateOnly と併せて使えません`
      );
    }
  }
  for (const a of rules.artifacts ?? []) {
    const nt = a.noneTogether;
    if (nt !== void 0 && !(nt.section && Array.isArray(nt.none) && nt.none.length > 0 && Array.isArray(nt.sections) && nt.sections.length > 0)) {
      problems.push(
        `成果物 ${a.id} の noneTogether に section、none（1 つ以上）、sections（1 つ以上）が必要です`
      );
    }
  }
  const prev = rules.previous;
  if (prev !== void 0) {
    const before = (n) => Number.isInteger(n) && n >= 1 && n < rules.stage;
    if (prev.record !== void 0 && (!before(prev.record.stage) || !Array.isArray(prev.record.decisions))) {
      problems.push("previous.record に、この段階より前の stage と decisions（配列）が必要です");
    }
    if (prev.passing !== void 0 && !(Array.isArray(prev.passing) && prev.passing.every(before))) {
      problems.push("previous.passing は、この段階より前の段階番号の配列にします");
    }
  }
  for (const i of rules.inputs ?? []) {
    if (typeof i.path !== "string" || typeof i.subitem !== "string" || !Array.isArray(i.required)) {
      problems.push("inputs[] に path、subitem、required（配列）が必要です");
    }
  }
  if (rules.definitions?.some((d) => d.from === "inputs") && !(rules.inputs?.length ?? 0)) {
    problems.push("definitions[].from が inputs のとき、inputs[] が必要です");
  }
  for (const [name, s] of Object.entries(scopes)) {
    kinds.push(s.kind);
    const refScope = s.childrenOf ?? s.referencing?.scope;
    if (refScope !== void 0 && !(refScope in scopes)) {
      problems.push(`範囲 ${name} が参照する範囲 ${refScope} が scopes にありません`);
    }
    if (s.emptyWithoutTable !== void 0 && s.childrenOf !== void 0) {
      problems.push(`範囲 ${name} の emptyWithoutTable は childrenOf と併せて使えません`);
    }
    if (s.childrenOf === void 0 && (!s.file || !s.section || !s.column)) {
      problems.push(`範囲 ${name} に file、section、column（または childrenOf）が必要です`);
    }
  }
  for (const c of rules.coverage ?? []) {
    if (c.scope !== void 0 && !(c.scope in scopes)) {
      problems.push(`対応の検査 ${c.id} の範囲 ${c.scope} が scopes にありません`);
    }
    if (c.definedIn !== void 0 && !c.referencedIn?.length) {
      problems.push(`対応の検査 ${c.id} の definedIn には referencedIn が必要です`);
    }
    if (c.inRow !== void 0 && (typeof c.inRow.column !== "string" || typeof c.inRow.equals !== "string" || !c.referencedIn?.length)) {
      problems.push(`対応の検査 ${c.id} の inRow には column、equals と referencedIn が必要です`);
    }
  }
  const usesInput = (rules.artifacts ?? []).some(
    (a) => (a.tables ?? []).some((t) => (t.rowValues ?? []).some((r) => r.input !== void 0))
  );
  if (usesInput && !(rules.inputs?.length ?? 0)) {
    problems.push("tables[].rowValues[].input を使うとき、inputs[] が必要です");
  }
  const fieldsUseInput = (rules.artifacts ?? []).some(
    (a) => (a.fields ?? []).some((f) => f.input !== void 0)
  );
  if (fieldsUseInput && !(rules.inputs?.length ?? 0)) {
    problems.push("fields[].input を使うとき、inputs[] が必要です");
  }
  for (const g of rules.generated ?? []) {
    if ([g.id, g.title, g.subitem, g.path, g.input].some((v) => typeof v !== "string")) {
      problems.push("generated[] に id、title、subitem、path、input が必要です");
    }
  }
  if ((rules.generated?.length ?? 0) > 0 && !(rules.inputs?.length ?? 0)) {
    problems.push("generated[] を使うとき、inputs[] が必要です");
  }
  for (const j of rules.json ?? []) {
    if (typeof j.files !== "string") problems.push(`JSON の成果物 ${j.id} に files が必要です`);
  }
  for (const t of rules.tokens ?? []) {
    if (!Array.isArray(t.files) || !Array.isArray(t.required)) {
      problems.push(`デザイントークン ${t.id} に files と required（配列）が必要です`);
    }
  }
  for (const o of rules.openapi ?? []) {
    if (typeof o.path !== "string") problems.push(`OpenAPI の成果物 ${o.id} に path が必要です`);
    kinds.push(o.idKind, ...o.refKinds ?? []);
  }
  const cm = rules.countermeasures;
  if (cm !== void 0) {
    const filled = (o, keys) => o !== void 0 && keys.every((k) => typeof o[k] === "string");
    if (!filled(cm.options, ["file", "section", "threat", "option", "place"]) || !filled(cm.decisions, ["file", "section", "threat", "decision", "option", "chosen"]) || !filled(cm.choice, ["subitem"]) || !Array.isArray(cm.choice?.unselectable)) {
      problems.push(
        "countermeasures に options（file、section、threat、option、place）、decisions（file、section、threat、decision、option、chosen）、choice（subitem、unselectable）が必要です"
      );
    }
    if (cm.report !== void 0 && (!filled(cm.report, ["subitem", "file", "section", "threat", "decision"]) || !Array.isArray(cm.report.exempt) || Object.values(cm.report.links ?? {}).some((p) => !isRegExp(p)))) {
      problems.push(
        "countermeasures.report に subitem、file、section、threat、decision、links（列名 → 正規表現）、exempt が必要です"
      );
    }
    const m = cm.modules;
    if (m !== void 0 && (!filled(m, ["subitem", "unlisted"]) || !Array.isArray(m.dirs) || !Array.isArray(m.places))) {
      problems.push("countermeasures.modules に subitem、dirs、unlisted、places が必要です");
    }
    const f = cm.finding;
    if (f !== void 0 && (!filled(f, ["subitem", "column", "other"]) || !filled(f.scan, ["file", "section", "column"]) || !Array.isArray(f.found))) {
      problems.push(
        "countermeasures.finding に subitem、column、scan（file、section、column）、found、other が必要です"
      );
    }
    if (cm.choice?.unselectableFindings !== void 0 && (!Array.isArray(cm.choice.unselectableFindings) || f === void 0)) {
      problems.push("countermeasures.choice.unselectableFindings は配列で、finding と使います");
    }
  }
  const ig = rules.ignoreFile;
  if (ig !== void 0) {
    if (![ig.id, ig.title, ig.subitem, ig.path, ig.idKind].every((v) => typeof v === "string") || !Array.isArray(ig.decision?.allowed) || typeof ig.expiry?.file !== "string") {
      problems.push(
        "ignoreFile に id、title、subitem、path、idKind、decision（allowed を含む）、expiry が必要です"
      );
    }
    kinds.push(ig.idKind);
  }
  const str = (v) => typeof v === "string" && v !== "";
  const cellRef = (c) => {
    const r = c;
    return [r?.file, r?.section, r?.column, r?.key?.column].every(str) && typeof r?.key?.equals === "string";
  };
  for (const a of rules.artifacts ?? []) {
    if (a.afterGate === true && a.path === void 0) {
      problems.push(`成果物 ${a.id} の afterGate には path が必要です`);
    }
    for (const t of a.tables ?? []) {
      for (const r of t.rowValues ?? []) {
        const at = `成果物 ${a.id} の節 ${t.section} の rowValues（${r.key?.equals}）`;
        if (r.inColumn !== void 0 && !(str(r.inColumn.section) && str(r.inColumn.column))) {
          problems.push(`${at} の inColumn に section と column が必要です`);
        }
        if (r.dir !== void 0 && !(str(r.dir) && r.dir.includes("{value}"))) {
          problems.push(`${at} の dir に {value} を含むパスが必要です`);
        }
        if (r.history !== void 0 && !(str(r.history.file) && str(r.history.input))) {
          problems.push(`${at} の history に file と input が必要です`);
        }
        if (r.severity !== void 0 && r.severity !== "error" && r.severity !== "warning") {
          problems.push(`${at} の severity は error か warning です`);
        }
      }
    }
  }
  for (const [name, s] of Object.entries(scopes)) {
    if (s.where !== void 0 && !(str(s.where.column) && (typeof s.where.equals === "string" || str(s.where.startsWith)))) {
      problems.push(`範囲 ${name} の where に column と、equals か startsWith が必要です`);
    }
  }
  const pinned = rules.previous?.pinned;
  if (pinned !== void 0 && (!str(pinned.file) || !Array.isArray(pinned.decisions) || !Array.isArray(pinned.rows) || pinned.rows.some((r) => !str(r.input) || !Array.isArray(r.stages)))) {
    problems.push("previous.pinned に file、rows（input と stages）、decisions が必要です");
  }
  if (pinned !== void 0 && !(rules.inputs?.length ?? 0)) {
    problems.push("previous.pinned を使うとき、inputs[] が必要です");
  }
  const wf = rules.workflow;
  if (wf !== void 0 && (![wf.id, wf.title, wf.subitem, wf.file, wf.section].every(str) || ![wf.columns?.operation, wf.columns?.workflow, wf.columns?.inputs, wf.columns?.job].every(
    str
  ) || ![wf.operations?.dispatch, wf.operations?.approve, wf.operations?.smoke].every(str) || ![wf.workflowFrom?.file, wf.workflowFrom?.section, wf.workflowFrom?.column].every(str) || wf.environment !== void 0 && !(str(wf.environment.input) && cellRef(wf.environment.cell)))) {
    problems.push(
      "workflow に id、title、subitem、file、section、columns（operation、workflow、inputs、job）、operations（dispatch、approve、smoke）、workflowFrom（file、section、column）が必要です（environment には input と cell）"
    );
  }
  const rel = rules.release;
  if (rel !== void 0 && (![rel.id, rel.title, rel.subitem, rel.file, rel.section, rel.commit, rel.record?.path].every(
    str
  ) || !Array.isArray(rel.record?.decisions) || !Array.isArray(rel.same) || rel.same.some((s) => !str(s.item) || !cellRef(s.cell)) || (rel.inputs ?? []).some((i) => ![i.item, i.file, i.input].every(str)))) {
    problems.push(
      "release に id、title、subitem、file、section、commit、record（path、decisions）、same（item と cell）が必要です（inputs には item、file、input）"
    );
  }
  return kinds;
}
function afterGatePaths(rules) {
  return (rules.artifacts ?? []).flatMap(
    (a) => a.afterGate === true && a.path !== void 0 ? [a.path] : []
  );
}
function loadRules(rulesDir, stage) {
  const ids = readJson(join3(rulesDir, "ids.json"));
  const rulesFile = `stage-${stage}.json`;
  const rules = readJson(join3(rulesDir, rulesFile));
  const problems = [];
  if (!Array.isArray(ids.prefixes) || typeof ids.kinds !== "object") {
    problems.push("ids.json に prefixes と kinds が必要です");
  }
  if (rules.stage !== stage) problems.push(`${rulesFile} の stage が ${stage} ではありません`);
  for (const key of ["gate", "title"]) {
    if (typeof rules[key] !== "string") problems.push(`${rulesFile} に ${key} が必要です`);
  }
  for (const key of ["scan", "artifacts", "definitions"]) {
    if (!Array.isArray(rules[key])) problems.push(`${rulesFile} に配列 ${key} が必要です`);
  }
  if (typeof rules.record?.path !== "string")
    problems.push(`${rulesFile} に record.path が必要です`);
  if (!Array.isArray(rules.record?.handoff) || rules.record.handoff.some((p) => typeof p !== "string" || normalizePath(p) === null))
    problems.push(`${rulesFile} に record.handoff（引き渡し物のパスの配列）が必要です`);
  const omitted = rules.record?.decisionsOmitted;
  if (!Array.isArray(omitted) || omitted.some((d) => typeof d !== "string" || d === "")) {
    problems.push(
      `${rulesFile} に record.decisionsOmitted（段階を行わない判定の値の配列）が必要です`
    );
  } else {
    const both = omitted.filter((d) => rules.record.decisionsRequiringPass?.includes(d));
    if (both.length > 0) {
      problems.push(
        `${rulesFile} の record.decisionsOmitted の値 ${both.join("、")} が decisionsRequiringPass にもあります`
      );
    }
  }
  const kinds = new Set(Object.keys(ids.kinds ?? {}));
  const usedKinds = [
    ...(rules.definitions ?? []).map((d) => d.kind),
    ...(rules.coverage ?? []).flatMap((c) => [c.each, ...c.contextReferences ?? []]),
    ...(rules.gherkin ?? []).flatMap((g) => [g.featureIdKind, g.scenarioIdKind]),
    ...(rules.consistency ?? []).map((c) => c.valueKind),
    ...validateStageKeys(rules, problems)
  ];
  for (const k of new Set(usedKinds))
    if (!kinds.has(k)) problems.push(`ID の種類 ${k} が ids.json にありません`);
  if (problems.length > 0) throw new ConfigError(problems.join("\n"));
  return { rules, ids, rulesFile };
}
function compareIds(a, b) {
  return a.localeCompare(b, "en", { numeric: true });
}
function check(id, title, findings, target, subitem) {
  return finalize({ id, title, subitem, target, status: "pass", findings });
}
var SUBITEM_ID_CHECKS = ["ids:format", "ids:duplicate", "ids:unresolved"];
function subitemTargets(rules) {
  const targets = /* @__PURE__ */ new Map();
  const add = (subitem, path) => targets.set(subitem, [...targets.get(subitem) ?? [], path]);
  for (const a of rules.artifacts) add(a.subitem, a.files ?? a.path ?? "");
  for (const g of rules.gherkin ?? []) add(g.subitem, g.files);
  for (const j of rules.json ?? []) add(j.subitem, j.files);
  for (const t of rules.tokens ?? []) for (const f of t.files) add(t.subitem, f);
  for (const o of rules.openapi ?? []) add(o.subitem, o.path);
  for (const i of rules.inputs ?? []) add(i.subitem, i.path);
  return targets;
}
function selectSubitem(checks, subitem, targets) {
  const own = checks.filter((c) => c.subitem === subitem);
  const ids = checks.filter((c) => SUBITEM_ID_CHECKS.includes(c.id)).map(
    (c) => finalize({
      ...c,
      status: "pass",
      findings: c.findings.filter((f) => f.file !== void 0 && matchesAny(f.file, targets))
    })
  );
  return [...own, ...ids];
}
function runGherkin(root, rules, classifier) {
  const features = { lines: /* @__PURE__ */ new Map(), definitions: [], broken: /* @__PURE__ */ new Set() };
  const checks = [];
  for (const g of rules.gherkin ?? []) {
    const files = globFiles(root, [g.files]);
    const findings = [];
    if (files.length < (g.minFiles ?? 1)) {
      findings.push({
        code: "gherkin.files.min",
        severity: "error",
        message: `${g.files} に一致するファイルが ${g.minFiles ?? 1} 件以上必要です（${files.length} 件）`
      });
    }
    for (const file of files) {
      const r = checkFeature(g, file, readText(root, file), classifier);
      findings.push(...r.findings);
      features.definitions.push(...r.definitions);
      features.lines.set(file, r.lines);
      if (r.broken) features.broken.add(file);
    }
    checks.push({
      subitem: g.subitem,
      check: check(`gherkin:${g.id}`, `${g.subitem} ${g.title}`, findings, g.files, g.subitem)
    });
  }
  return { checks, features };
}
function fixedFiles(rules) {
  return [
    ...rules.definitions.filter((d) => d.from === "inputs").flatMap((d) => d.files),
    ...Object.values(rules.scopes ?? {}).flatMap(
      (s) => s.from === "inputs" && s.file ? [s.file] : []
    )
  ];
}
function prepare(rulesDir, stage, root, top) {
  const { rules, ids, rulesFile } = loadRules(rulesDir, stage);
  const classifier = new IdClassifier(ids);
  const gherkin = runGherkin(root, rules, classifier);
  const inputs = loadInputs(root, rules, { files: fixedFiles(rules), record: rules.record, top });
  const scan = scanIds(root, rules, classifier, gherkin.features, inputs.docs);
  return {
    rules,
    ids,
    rulesFile,
    classifier,
    gherkin,
    inputs,
    scan,
    resolver: new Resolver(scan)
  };
}
function idChecks(root, p, scopes, gate) {
  const { rules, scan, resolver, classifier } = p;
  const { tokens } = scan;
  const results = [];
  const format = scan.allTokens.filter((t) => t.kind === null).map((t) => ({
    code: "id.format",
    severity: "error",
    message: `ID の形式が不正です: ${t.id}（形式は .ccsdd/docs/reference/process/ids.md）`,
    file: t.file,
    line: t.line
  }));
  results.push(check("ids:format", "ID の形式", format));
  const duplicate = [];
  for (const d of scan.definitions) {
    const prev = resolver.local.get(d.id);
    if (prev && prev !== d) {
      duplicate.push({
        code: "id.duplicate",
        severity: "error",
        message: `ID ${d.id} が重複して定義されています（最初の定義: ${prev.file}:${prev.line}）`,
        file: d.file,
        line: d.line
      });
    }
  }
  results.push(check("ids:duplicate", "ID の重複", duplicate));
  const references = tokens.filter(
    (t) => t.kind !== null && !isDefinitionToken(t, scan.definitions)
  );
  const unresolved = references.filter((t) => !resolver.isResolved(t.id)).map((t) => ({
    code: "id.unresolved",
    severity: "error",
    message: `参照先の ID ${t.id} が定義されていません`,
    file: t.file,
    line: t.line
  }));
  results.push(check("ids:unresolved", "ID 参照の解決", unresolved));
  const tableCache = /* @__PURE__ */ new Map();
  const columnOf = (t) => {
    const doc = scan.docs.get(t.file);
    if (!doc) return void 0;
    if (!tableCache.has(t.file)) tableCache.set(t.file, parseTables(doc));
    return tableHeaderAt(doc, t.line, t.column, tableCache.get(t.file));
  };
  const definitions = resolver.all();
  for (const c of rules.coverage ?? []) {
    if (c.gateOnly && !gate) continue;
    const sw = c.skipWhenNone;
    if (sw) {
      const doc = scan.docs.get(sw.file) ?? (exists(root, sw.file) ? parseMarkdown(readText(root, sw.file)) : void 0);
      const s = doc ? findSection(doc, sw.section) : void 0;
      if (doc && s && startsWithAny(doc, s, sw.none)) {
        results.push({
          ...check(`coverage:${c.id}`, c.title, [], void 0, c.subitem),
          status: "skip",
          reason: `${sw.file} の節「${sw.section}」が「${sw.none.join("」か「")}」`
        });
        continue;
      }
    }
    const severity = c.severity ?? "error";
    const findings = [];
    const scope = c.scope === void 0 ? void 0 : scopes.get(c.scope);
    for (const problem of scope?.problems ?? []) {
      findings.push({
        code: "scope.unresolved",
        severity: "error",
        message: `範囲「${c.scope}」を決められません: ${problem}`
      });
    }
    const inSection = (t) => {
      if (!c.inSection) return true;
      const doc = scan.docs.get(t.file);
      const s = doc ? findSection(doc, c.inSection) : void 0;
      return s !== void 0 && t.line >= s.startLine && t.line <= s.endLine;
    };
    const columns = c.inColumn === void 0 ? void 0 : Array.isArray(c.inColumn) ? c.inColumn : [c.inColumn];
    const inColumn = (t) => !columns || columns.includes(columnOf(t) ?? "");
    const inBlock = (t) => !c.inBlock || scan.docs.get(t.file)?.inFence[t.line - 1] === true;
    const headingRe = c.inHeading === void 0 ? void 0 : new RegExp(c.inHeading, "u");
    const inHeading = (t) => {
      if (!headingRe) return true;
      const h = scan.docs.get(t.file)?.headings.find((x) => x.line === t.line);
      return h !== void 0 && headingRe.exec(h.text)?.[1] === t.id;
    };
    const inRow = (t) => {
      if (!c.inRow) return true;
      const doc = scan.docs.get(t.file);
      if (!doc) return false;
      if (!tableCache.has(t.file)) tableCache.set(t.file, parseTables(doc));
      for (const tb of tableCache.get(t.file) ?? []) {
        const row = tb.rows.find((r) => r.line === t.line);
        if (!row) continue;
        const i = tb.header.indexOf(c.inRow.column);
        return i >= 0 && unquoteCell(row.cells[i] ?? "") === c.inRow.equals;
      }
      return false;
    };
    const where = (files) => `${files.join(", ")}${c.inSection ? ` の節「${c.inSection}」` : ""}${columns ? ` の列「${columns.join("」か「")}」` : ""}${c.inRow ? ` の${c.inRow.column}が「${c.inRow.equals}」の行` : ""}${c.inBlock ? " のコードブロック" : ""}${c.inHeading ? ` の見出し（${c.inHeading}）` : ""}`;
    if (c.definedIn) {
      const { file, section } = c.definedIn;
      const doc = scan.docs.get(file);
      const s = doc ? findSection(doc, section) : void 0;
      const seen = /* @__PURE__ */ new Set();
      for (const t of references) {
        if (t.kind !== c.each || seen.has(`${t.file}:${t.id}`)) continue;
        if (!matchesAny(t.file, c.referencedIn ?? []) || !inSection(t) || !inColumn(t)) continue;
        if (!inRow(t) || !inBlock(t) || !inHeading(t)) continue;
        seen.add(`${t.file}:${t.id}`);
        const d = resolver.local.get(t.id);
        if (d && s && d.file === file && d.line >= s.startLine && d.line <= s.endLine) continue;
        findings.push({
          code: "id.coverage",
          severity,
          message: `${t.id}（${where(c.referencedIn ?? [])}）が ${file} の節「${section}」で定義されていません`,
          file: t.file,
          line: t.line
        });
      }
      results.push(check(`coverage:${c.id}`, c.title, findings, void 0, c.subitem));
      continue;
    }
    const stems = c.files === void 0 ? void 0 : new Set(globFiles(root, [c.files]).map(stemOf));
    for (const d of definitions) {
      if (d.kind !== c.each) continue;
      if (scope && !scope.ids.has(d.id)) continue;
      if (c.referencedIn) {
        const referenced = references.some(
          (t) => t.id === d.id && matchesAny(t.file, c.referencedIn ?? []) && inSection(t) && inColumn(t) && inRow(t) && inBlock(t) && inHeading(t)
        );
        if (!referenced) {
          findings.push({
            code: "id.coverage",
            severity,
            message: `${d.id} が ${where(c.referencedIn)} で参照されていません`,
            file: d.file,
            line: d.line
          });
        }
      }
      if (stems && !stems.has(d.id)) {
        findings.push({
          code: "id.file",
          severity,
          message: `${d.id} のファイル（${c.files} のうち名前が ${d.id} のもの）がありません`,
          file: d.file,
          line: d.line
        });
      }
      for (const kind of c.contextReferences ?? []) {
        const inRange = scan.rangeTokens.some(
          (t) => t.file === d.file && t.line >= d.range[0] && t.line <= d.range[1] && !(t.line === d.line && t.id === d.id) && t.kind === kind
        );
        if (!inRange) {
          findings.push({
            code: "id.context",
            severity,
            message: `${d.id} の定義（${d.file}:${d.range[0]}-${d.range[1]}）に ${kind} の参照がありません`,
            file: d.file,
            line: d.line
          });
        }
      }
    }
    results.push(check(`coverage:${c.id}`, c.title, findings, void 0, c.subitem));
  }
  for (const c of rules.consistency ?? []) {
    if (c.gateOnly && !gate) continue;
    const severity = c.severity ?? "error";
    const findings = [];
    const doc = scan.docs.get(c.file);
    const section = doc ? findSection(doc, c.section) : void 0;
    const table = doc && section ? parseTables(doc, section).find(
      (t) => t.header.includes(c.keyColumn) && t.header.includes(c.valueColumn)
    ) : void 0;
    const ki = table?.header.indexOf(c.keyColumn) ?? -1;
    const vi = table?.header.indexOf(c.valueColumn) ?? -1;
    for (const row of table?.rows ?? []) {
      const idsIn = (cell) => classifier.tokens(c.file, [cell ?? ""]);
      const values = idsIn(row.cells[vi]).filter((t) => t.kind === c.valueKind);
      for (const key of idsIn(row.cells[ki]).filter((t) => t.kind !== null)) {
        const d = resolver.definition(key.id);
        if (!d) continue;
        for (const v of values) {
          const written = scan.rangeTokens.some(
            (t) => t.file === d.file && t.line >= d.range[0] && t.line <= d.range[1] && t.id === v.id
          );
          if (!written) {
            findings.push({
              code: "id.consistency",
              severity,
              message: `${key.id} の行の${c.valueColumn} ${v.id} が、${key.id} の定義（${d.file}）に書かれていません`,
              file: c.file,
              line: row.line
            });
          }
        }
      }
    }
    results.push(check(`consistency:${c.id}`, c.title, findings, c.file, c.subitem));
  }
  return results;
}
function checkRecord(root, rules, artifactsPassed) {
  const rule = rules.record;
  const result = checkArtifact(root, { ...rule, required: true }, "record");
  if (!existsSync2(join3(root, rule.path))) return { check: result, decision: null };
  const doc = parseMarkdown(readText(root, rule.path));
  result.findings.push(...checkRecordTitle(doc, rules), ...checkDecisionCount(doc, rule));
  const decision = findFields(doc, rule.decisionKey)[0];
  if (decision && rule.decisionsRequiringPass.includes(decision.value) && !artifactsPassed) {
    result.findings.push({
      code: "record.decision.inconsistent",
      severity: "error",
      message: `判定が「${decision.value}」ですが、成果物の機械チェックが不合格です`,
      file: rule.path,
      line: decision.line
    });
  }
  result.findings.push(...checkHandoff(doc, rule), ...checkTarget(root, doc, rules));
  return { check: finalize(result), decision: decision?.value || null };
}
function checkRecordTitle(doc, rules) {
  const title = doc.headings.find((h) => h.level === 1);
  if (title && new RegExp(`^${rules.gate}(?:[:：\\s]|$)`).test(title.text)) return [];
  return [
    {
      code: "record.gate.id",
      severity: "error",
      message: `判定記録の題（# 見出し）が ${rules.gate} で始まっていません`,
      file: rules.record.path,
      line: title?.line
    }
  ];
}
function checkDecisionCount(doc, rule) {
  const fields = findFields(doc, rule.decisionKey);
  return fields.slice(1).map((f) => ({
    code: "record.decision.multiple",
    severity: "error",
    message: `「${rule.decisionKey}」の箇条が ${fields.length} 件あります（判定は最初の箇条「${fields[0]?.value ?? ""}」で読みます）。「人の判定」の節の 1 件だけを残してください`,
    file: rule.path,
    line: f.line
  }));
}
function omittedDecision(root, rules) {
  const rule = rules.record;
  if (!exists(root, rule.path)) return null;
  const value = findFields(parseMarkdown(readText(root, rule.path)), rule.decisionKey)[0]?.value;
  return value !== void 0 && rule.decisionsOmitted.includes(value) ? value : null;
}
function checkOmittedRecord(root, rules) {
  const rule = rules.record;
  const result = checkArtifact(
    root,
    {
      id: rule.id,
      title: rule.title,
      subitem: rule.subitem,
      path: rule.path,
      required: true,
      fields: rule.fields
    },
    "record"
  );
  if (!exists(root, rule.path)) return result;
  const doc = parseMarkdown(readText(root, rule.path));
  result.findings.push(...checkRecordTitle(doc, rules), ...checkDecisionCount(doc, rule));
  return finalize(result);
}
function columnValues(doc, sectionName, column) {
  const section = findSection(doc, sectionName);
  const table = section ? parseTables(doc, section).find((t) => t.header.includes(column)) : void 0;
  if (!table) return [];
  const ci = table.header.indexOf(column);
  return table.rows.map((r) => ({ value: unquoteCell(r.cells[ci] ?? ""), line: r.line }));
}
function checkHandoff(doc, rule) {
  const section = findSection(doc, "引き渡し物");
  if (!section) return [];
  const handed = new Set(
    columnValues(doc, "引き渡し物", "パス").map((v) => normalizePath(v.value))
  );
  return rule.handoff.filter((p) => !handed.has(normalizePath(p))).map((p) => ({
    code: "record.handoff.missing",
    severity: "error",
    message: `「引き渡し物」にパス ${p} がありません（段階の文書の「判定と引き渡し物」の表）`,
    file: rule.path,
    line: section.heading.line
  }));
}
var stageDocsPathspec = (stage) => `:(glob)docs/${String(stage).padStart(2, "0")}-*/**`;
function checkTarget(root, doc, rules) {
  if (git(root, ["rev-parse", "--show-prefix"]) !== "" || git(root, ["rev-parse", "--verify", "--quiet", "HEAD"]) === null)
    return [];
  const findings = [];
  const file = rules.record.path;
  const err = (code, message, line) => findings.push({ code, severity: "error", message, file, line });
  const spec = stageDocsPathspec(rules.stage);
  const seen = /* @__PURE__ */ new Set();
  for (const { value, line } of columnValues(doc, "対象", "コミット")) {
    if (value === "" || seen.has(value)) continue;
    seen.add(value);
    const commit = /^[0-9a-f]{7,40}$/.test(value) ? git(root, ["rev-parse", "--verify", "--quiet", `${value}^{commit}`]) : null;
    if (commit === null) {
      err("record.target.commit", `「対象」のコミット ${value} がリポジトリにありません`, line);
      continue;
    }
    if (!runGit(root, ["merge-base", "--is-ancestor", commit, "HEAD"]).ok) {
      err(
        "record.target.commit",
        `「対象」のコミット ${value} が HEAD の履歴にありません（判定の PR を squash か rebase でマージしたときに起きる）`,
        line
      );
      continue;
    }
    const changed = git(root, ["diff", "--name-only", "--no-renames", commit, "--", spec]);
    const untracked = git(root, ["ls-files", "--others", "--exclude-standard", "--", spec]);
    const after = new Set(afterGatePaths(rules).map(normalizePath));
    const files = [...(changed ?? "").split("\n"), ...(untracked ?? "").split("\n")].filter(
      (f) => f !== "" && !after.has(normalizePath(f))
    );
    if (changed === null || untracked === null) {
      err("record.target.commit", `「対象」のコミット ${value} との差分を読めません`, line);
    } else if (files.length > 0) {
      const shown2 = files.slice(0, 5).join("、") + (files.length > 5 ? ` ほか ${files.length - 5} 件` : "");
      err(
        "record.target.changed",
        `「対象」のコミット ${value.slice(0, 12)} の後に段階の成果物が変わっています（${shown2}）。判定の小項目を起動し直して判定記録を書き直す`,
        line
      );
    }
  }
  return findings;
}
var resultPath = (stage) => `gates/gate-${stage}.result.json`;
function summarize(checks) {
  const findings = checks.flatMap((c) => c.findings);
  return {
    checks: checks.length,
    failed: checks.filter((c) => c.status === "fail").length,
    skipped: checks.filter((c) => c.status === "skip").length,
    errors: findings.filter((f) => f.severity === "error").length,
    warnings: findings.filter((f) => f.severity === "warning").length
  };
}
function inputCommits(inputs) {
  const map = /* @__PURE__ */ new Map();
  for (const r of inputs.records) {
    for (const st of r.rows ?? []) {
      const { input, commit } = st.row;
      if (input !== "" && /^[0-9a-f]{40}$/.test(commit) && !map.has(input)) map.set(input, commit);
    }
  }
  return map;
}
function inputSources(inputs) {
  const map = /* @__PURE__ */ new Map();
  for (const r of inputs.records) {
    for (const st of r.rows ?? []) {
      const { input, repo, commit, path } = st.row;
      if (input !== "" && !map.has(input)) map.set(input, { repo, commit, path });
    }
  }
  return map;
}
function checkPrevious(options, rule, inputs) {
  const { root } = options;
  const findings = [];
  if (rule.pinned) findings.push(...checkPinnedRecords(rule.pinned, inputs));
  if (rule.record) {
    const { stage, decisions } = rule.record;
    const path = `gates/gate-${stage}.md`;
    if (!exists(root, path)) {
      findings.push({
        code: "previous.record.missing",
        severity: "error",
        message: `段階 ${stage} の判定記録 ${path} がありません`,
        file: path
      });
    } else {
      const doc = parseMarkdown(readText(root, path));
      const decision = findFields(doc, "判定")[0];
      if (!decision || !decisions.includes(decision.value)) {
        findings.push({
          code: "previous.record.decision",
          severity: "error",
          message: `段階 ${stage} の判定記録の判定が「${decision?.value ?? ""}」です（${decisions.join(" か ")} が必要）`,
          file: path,
          line: decision?.line
        });
      }
    }
  }
  const cache = options.previousCache ?? /* @__PURE__ */ new Map();
  for (const stage of rule.passing ?? []) {
    const result = cache.get(stage) ?? runGate({
      stage,
      root,
      rulesDir: options.rulesDir,
      record: true,
      write: false,
      now: options.now,
      // 更新の検知は警告だけで合否を変えないため、前の段階の検査では main を取得しない
      detectUpdates: false,
      previousCache: cache
    }).result;
    cache.set(stage, result);
    if (result.passed) continue;
    const failed = result.checks.filter((c) => c.status === "fail").map((c) => c.title);
    const shown2 = failed.slice(0, 5).join("、") + (failed.length > 5 ? ` ほか ${failed.length - 5} 件` : "");
    findings.push({
      code: "previous.failed",
      severity: "error",
      message: `段階 ${stage}（${result.gate} ${result.title}）の完了条件の検査が不合格です（不合格の検査: ${shown2}）。再判定が要る段階のため、段階 ${stage} を再判定する（.ccsdd/docs/reference/process/common.md の「再判定」）`
    });
  }
  return check("previous", "前の段階", findings);
}
function checkPinnedRecords(rule, inputs) {
  const findings = [];
  const file = rule.file;
  const err = (code, message, line) => findings.push({ code, severity: "error", message, file, line });
  const rows = inputs.records.find((r) => normalizePath(r.rule.path) === normalizePath(file))?.rows;
  for (const { input, stages } of rule.rows) {
    const st = rows?.find((r) => r.row.input === input);
    if (!st) {
      err("previous.pinned.missing", `入力記録 ${file} に「${input}」の行がありません`);
      continue;
    }
    const { repo, commit, line } = st.row;
    if (!st.available || inputs.top === null) {
      err(
        "previous.pinned.unavailable",
        `「${input}」の固定先（${repo} のコミット ${commit.slice(0, 7)}）を読めないため、段階 ${stages.join("・")} の判定記録を確かめられません`,
        line
      );
      continue;
    }
    const paths = stages.map((n) => `gates/gate-${n}.md`);
    const blobs = readBlobs(inputs.top, commit, paths);
    for (const path of paths) {
      const blob = blobs.get(path);
      if (!blob) {
        err(
          "previous.pinned.missing",
          `「${input}」の固定先（${repo} のコミット ${commit.slice(0, 7)}）に判定記録 ${path} がありません`,
          line
        );
        continue;
      }
      const decision = findFields(parseMarkdown(blob.toString("utf8")), "判定")[0]?.value ?? "";
      if (!rule.decisions.includes(decision)) {
        err(
          "previous.pinned.decision",
          `「${input}」の固定先（${repo} のコミット ${commit.slice(0, 7)}）の ${path} の判定が「${decision}」です（${rule.decisions.join(" か ")} が必要）`,
          line
        );
      }
    }
  }
  return findings;
}
function runGate(options) {
  const { stage, root, subitem } = options;
  const loaded = loadRules(options.rulesDir, stage);
  const targets = subitem === void 0 ? void 0 : subitemTargets(loaded.rules).get(subitem);
  if (subitem !== void 0) {
    if (options.record) throw new ConfigError("--subitem と --record は同時に指定できません");
    if (!targets) {
      const known = [...subitemTargets(loaded.rules).keys()].sort(compareIds).join(", ");
      throw new ConfigError(
        `小項目 ${subitem} は段階 ${stage} の成果物の小項目ではありません（成果物の小項目: ${known}）`
      );
    }
  }
  if (options.record) {
    const omitted = omittedDecision(root, loaded.rules);
    if (omitted !== null) {
      const record = checkOmittedRecord(root, loaded.rules);
      return finishGate(options, loaded, {
        checks: [record],
        passed: record.status !== "fail",
        artifactsPassed: true,
        decision: omitted,
        ids: {}
      });
    }
  }
  const p = prepare(options.rulesDir, stage, root);
  const { rules, classifier, resolver, inputs } = p;
  const gate = subitem === void 0;
  const ctx = {
    gate,
    ids: classifier,
    inputNames: (rules.inputs?.length ?? 0) > 0 ? inputs.names : void 0,
    inputCommits: inputCommits(inputs),
    isDefined: resolver.isDefined,
    root
  };
  const bySubitem = [];
  for (const a of rules.artifacts)
    bySubitem.push({ subitem: a.subitem, check: checkArtifact(root, a, "artifact", ctx) });
  bySubitem.push(...p.gherkin.checks);
  for (const j of rules.json ?? [])
    bySubitem.push({ subitem: j.subitem, check: checkJson(root, j, ctx.inputNames) });
  for (const t of rules.tokens ?? [])
    bySubitem.push({ subitem: t.subitem, check: checkTokens(root, t) });
  for (const o of rules.openapi ?? []) {
    const text = exists(root, o.path) ? readText(root, o.path) : void 0;
    bySubitem.push({ subitem: o.subitem, check: checkOpenApi(o, text, classifier) });
  }
  const sources = inputSources(inputs);
  for (const g of rules.generated ?? [])
    bySubitem.push({
      subitem: g.subitem,
      check: checkGenerated(root, g, sources.get(g.input), gate)
    });
  if (rules.countermeasures) {
    for (const c of checkCountermeasures(root, rules.countermeasures, gate)) {
      bySubitem.push({ subitem: c.subitem ?? "", check: c });
    }
  }
  if (rules.ignoreFile) {
    bySubitem.push({
      subitem: rules.ignoreFile.subitem,
      check: checkIgnoreFile(root, rules.ignoreFile, classifier)
    });
  }
  if (rules.workflow)
    bySubitem.push({ subitem: rules.workflow.subitem, check: checkWorkflow(root, rules.workflow) });
  if (rules.release)
    bySubitem.push({ subitem: rules.release.subitem, check: checkRelease(root, rules.release) });
  for (const r of inputs.records) {
    const detectUpdates = options.detectUpdates !== false && (gate || subitem === r.rule.subitem);
    bySubitem.push({
      subitem: r.rule.subitem,
      check: checkInputs(root, r, inputs, classifier, resolver.isFixedResolved, { detectUpdates })
    });
  }
  let checks = bySubitem.sort((a, b) => compareIds(a.subitem, b.subitem)).map((x) => x.check);
  if (gate && rules.previous) checks.unshift(checkPrevious(options, rules.previous, inputs));
  const scopes = evaluateScopes(
    rules.scopes ?? {},
    (file, fromInputs) => {
      if (fromInputs) {
        const d = inputs.docs.find((x) => x.inRows && x.path === file);
        const doc2 = d ? p.scan.docs.get(d.label) : void 0;
        return d && doc2 ? { doc: doc2, label: d.label } : void 0;
      }
      const doc = p.scan.docs.get(file) ?? (exists(root, file) ? parseMarkdown(readText(root, file)) : void 0);
      return doc ? { doc, label: file } : void 0;
    },
    classifier,
    resolver.all().map((d) => d.id)
  );
  checks.push(...idChecks(root, p, scopes, gate));
  if (subitem !== void 0 && targets) checks = selectSubitem(checks, subitem, targets);
  const artifactsPassed = checks.every((c) => c.status !== "fail");
  let passed = artifactsPassed;
  let decision = null;
  if (options.record) {
    const record = checkRecord(root, rules, artifactsPassed);
    checks.push(record.check);
    decision = record.decision;
    const requiresPass = decision === null || rules.record.decisionsRequiringPass.includes(decision);
    passed = record.check.status !== "fail" && (artifactsPassed || !requiresPass);
  }
  const defined = {};
  for (const id of new Set(p.scan.definitions.map((d) => d.id))) {
    const kind = classifier.classify(id) ?? "unknown";
    defined[kind] = [...defined[kind] ?? [], id];
  }
  for (const k of Object.keys(defined)) defined[k]?.sort(compareIds);
  return finishGate(options, p, { checks, passed, artifactsPassed, decision, ids: defined });
}
function finishGate(options, loaded, outcome) {
  const { stage, root, subitem } = options;
  const out = resultPath(stage);
  const commit = git(root, ["rev-parse", "HEAD"]);
  const status = git(root, ["status", "--porcelain", "--", ".", `:(exclude)${out}`]);
  const result = {
    schemaVersion: 1,
    tool: { name: TOOL_NAME, version: TOOL_VERSION },
    stage,
    gate: loaded.rules.gate,
    title: loaded.rules.title,
    mode: options.record ? "record" : "artifacts",
    checkedAt: (options.now ?? /* @__PURE__ */ new Date()).toISOString(),
    commit,
    dirty: status === null ? null : status !== "",
    rules: loaded.rulesFile,
    ...subitem === void 0 ? {} : { subitem },
    passed: outcome.passed,
    artifactsPassed: outcome.artifactsPassed,
    decision: outcome.decision,
    summary: summarize(outcome.checks),
    checks: outcome.checks,
    ids: outcome.ids
  };
  if (options.write === false || subitem !== void 0) return { result };
  mkdirSync2(join3(root, "gates"), { recursive: true });
  writeFileSync2(join3(root, out), `${JSON.stringify(result, null, 2)}
`, "utf8");
  return { result, written: out };
}
function withRefTree(root, ref, fn) {
  const top = gitTop(root);
  if (top === null)
    throw new ConfigError(`--defs-ref には git の作業ツリーの --root が要ります: ${root}`);
  const commit = /^-/.test(ref) ? null : git(top, ["rev-parse", "--verify", "--quiet", `${ref}^{commit}`]);
  if (!commit) throw new ConfigError(`--defs-ref の ref のコミットを読めません: ${ref}`);
  const entries = (listTree(top, commit, ".") ?? []).filter((e) => e.type === "blob");
  const dir = mkdtempSync(join3(tmpdir(), "gate-check-ref-"));
  try {
    for (const [path, buf] of readBlobs(
      top,
      commit,
      entries.map((e) => e.path)
    )) {
      const target = join3(dir, ...path.split("/"));
      mkdirSync2(dirname2(target), { recursive: true });
      writeFileSync2(target, buf);
    }
    return fn(dir, top);
  } finally {
    rmSync2(dir, { recursive: true, force: true });
  }
}
function inputProblems(p) {
  return p.inputs.records.flatMap(
    (r) => r.rows === null ? [
      {
        code: "inputs.missing",
        severity: "warning",
        message: `入力記録 ${r.rule.path} が無いため、固定先の ID を解決に使えません`,
        file: r.rule.path
      }
    ] : r.findings.filter((f) => f.code === "inputs.fetch.failed" || f.code === "inputs.git")
  );
}
function runPrBody(options) {
  const { stage, root } = options;
  const p = prepare(options.rulesDir, stage, root);
  let loadProblems = inputProblems(p);
  let isResolved = p.resolver.isResolved;
  const useDefs = (d) => {
    const failed = new Set(inputProblems(d).map((f) => f.file));
    loadProblems = loadProblems.filter((f) => failed.has(f.file));
    isResolved = (id) => p.resolver.isResolved(id) || d.resolver.isResolved(id);
  };
  if (options.defsRoot !== void 0 && options.defsRef !== void 0) {
    throw new ConfigError("--defs-root と --defs-ref は同時に指定できません");
  }
  if (options.defsRoot !== void 0) useDefs(prepare(options.rulesDir, stage, options.defsRoot));
  if (options.defsRef !== void 0) {
    withRefTree(
      root,
      options.defsRef,
      (dir, top) => useDefs(prepare(options.rulesDir, stage, dir, top))
    );
  }
  const checks = checkPrBody(
    options.body,
    options.issue,
    p.classifier,
    isResolved,
    loadProblems,
    options.bodyFile,
    options.requestIssues
  );
  const passed = checks.every((c) => c.status !== "fail");
  return {
    schemaVersion: 1,
    tool: { name: TOOL_NAME, version: TOOL_VERSION },
    stage,
    gate: p.rules.gate,
    title: p.rules.title,
    mode: "pr-body",
    checkedAt: (options.now ?? /* @__PURE__ */ new Date()).toISOString(),
    commit: git(root, ["rev-parse", "HEAD"]),
    dirty: null,
    rules: p.rulesFile,
    passed,
    artifactsPassed: passed,
    decision: null,
    summary: summarize(checks),
    checks,
    ids: {}
  };
}
function runExportInputs(options) {
  const { rules } = loadRules(options.rulesDir, options.stage);
  if (!(rules.inputs?.length ?? 0)) {
    throw new ConfigError(`段階 ${options.stage} の完了条件に入力記録（inputs）がありません`);
  }
  return exportInputs(options.root, rules, options.outDir);
}

// gate-checker/src/pr-check.ts
var STAGE_RE = "([1-9]|1[0-2])";
var DOCS = /^docs\/(\d{2})-[^/]+\//;
var RECORD = new RegExp(`^gates/gate-${STAGE_RE}\\.(md|result\\.json)$`);
function stageOfPath(path) {
  const d = DOCS.exec(path);
  if (d?.[1]) {
    const n = Number(d[1]);
    return n >= 1 && n <= 12 ? { stage: n, kind: "docs" } : null;
  }
  const r = RECORD.exec(path);
  return r?.[1] ? { stage: Number(r[1]), kind: "record" } : null;
}
function recordStages(root) {
  const dir = join4(root, "gates");
  if (!existsSync3(dir)) return [];
  const re = new RegExp(`^gate-${STAGE_RE}\\.md$`);
  return readdirSync2(dir).map((f) => re.exec(f)?.[1]).filter((n) => n !== void 0).map(Number);
}
function runPrCheck(options) {
  const { root, rulesDir } = options;
  if (gitTop(root) === null) throw new ConfigError(`git のリポジトリではありません: ${root}`);
  const base = git(root, ["rev-parse", "--verify", "--quiet", `${options.base}^{commit}`]);
  if (base === null) {
    throw new ConfigError(
      `差分の起点 ${options.base} がありません（CI では checkout の fetch-depth: 0 で履歴を取得する）`
    );
  }
  const mergeBase = git(root, ["merge-base", base, "HEAD"]);
  if (mergeBase === null) throw new ConfigError(`${options.base} と HEAD の分岐点がありません`);
  const diff = git(root, ["diff", "--name-only", "--no-renames", mergeBase, "HEAD"]);
  if (diff === null) throw new ConfigError(`${options.base} からの差分を読めません`);
  const files = diff.split("\n").filter((f) => f !== "");
  const changed = /* @__PURE__ */ new Set();
  const docsChanged = /* @__PURE__ */ new Map();
  const recordChanged = /* @__PURE__ */ new Set();
  for (const f of files) {
    const s = stageOfPath(f);
    if (!s) continue;
    changed.add(s.stage);
    if (s.kind === "docs") docsChanged.set(s.stage, [...docsChanged.get(s.stage) ?? [], f]);
    if (f === `gates/gate-${s.stage}.md`) recordChanged.add(s.stage);
  }
  const branchStage = new RegExp(`^stage-${STAGE_RE}$`).exec(options.branch ?? "")?.[1];
  const reasons = /* @__PURE__ */ new Map();
  for (const n of recordStages(root)) reasons.set(n, ["record"]);
  if (branchStage) {
    const n = Number(branchStage);
    reasons.set(n, [...reasons.get(n) ?? [], "branch"]);
  }
  const previousCache = /* @__PURE__ */ new Map();
  const stages = [...reasons.keys()].sort((a, b) => a - b).map((stage) => {
    const why2 = reasons.get(stage) ?? [];
    const required = changed.has(stage) || why2.includes("branch");
    try {
      const { result } = runGate({
        stage,
        root,
        rulesDir,
        record: true,
        write: false,
        previousCache
      });
      const level = result.passed ? "pass" : required ? "fail" : "warn";
      return { stage, reasons: why2, changed: changed.has(stage), level, result };
    } catch (e) {
      if (!(e instanceof ConfigError)) throw e;
      return {
        stage,
        reasons: why2,
        changed: changed.has(stage),
        level: "fail",
        error: e.message
      };
    }
  });
  const postGate = [];
  const afterGate = (stage) => {
    try {
      return new Set(afterGatePaths(loadRules(rulesDir, stage).rules));
    } catch (e) {
      if (e instanceof ConfigError) return /* @__PURE__ */ new Set();
      throw e;
    }
  };
  if (options.toMain) {
    for (const [stage, all] of [...docsChanged].sort((a, b) => a[0] - b[0])) {
      const record = `gates/gate-${stage}.md`;
      if (recordChanged.has(stage)) continue;
      const paths = all.filter((p) => !afterGate(stage).has(p));
      if (paths.length === 0) continue;
      if (!runGit(root, ["cat-file", "-e", `${mergeBase}:${record}`]).ok) continue;
      const shown2 = paths.slice(0, 5).join("、") + (paths.length > 5 ? ` ほか ${paths.length - 5} 件` : "");
      postGate.push({
        code: "pr.rejudge.required",
        severity: "error",
        message: `判定済みの段階 ${stage} の成果物を変えていますが、判定記録 ${record} を変えていません（${shown2}）。成果物の変更は、作業ブランチ stage-${stage} で再判定して判定の PR で main に入れる`,
        file: paths[0]
      });
    }
  }
  return {
    mergeBase,
    changedStages: [...changed].sort((a, b) => a - b),
    stages,
    postGateChecked: options.toMain === true,
    postGate,
    passed: stages.every((s) => s.level !== "fail") && postGate.length === 0
  };
}
var LEVEL = {
  pass: "合格",
  fail: "不合格（失敗）",
  warn: "不合格（警告: 再判定が要る段階）"
};
var why = (s) => [
  s.reasons.includes("record") ? "判定記録がある" : "",
  s.reasons.includes("branch") ? "PR を出す作業ブランチ" : "",
  s.changed ? "PR が変えた" : "PR が変えていない"
].filter(Boolean).join("、");
var errorCodes = (s) => [
  ...new Set(
    (s.result?.checks ?? []).flatMap(
      (c) => c.findings.filter((f) => f.severity === "error").map((f) => f.code)
    )
  )
];
function stageMessage(s) {
  if (s.error) return `段階 ${s.stage} の完了条件を読めません: ${s.error}`;
  const codes = errorCodes(s);
  const head = `段階 ${s.stage}（${s.result?.gate} ${s.result?.title}）の成果物か判定記録が、今の完了条件に不合格（${codes.join("、") || "指摘なし"}）`;
  if (s.level === "warn") {
    return `${head}。この PR は段階 ${s.stage} の成果物と判定記録を変えていないため、失敗にしない。段階に共通の進め方の「再判定」で段階 ${s.stage} を再判定する`;
  }
  return head;
}
var escapeData = (s) => s.replace(/%/g, "%25").replace(/\r/g, "%0D").replace(/\n/g, "%0A");
var escapeProperty = (s) => escapeData(s).replace(/:/g, "%3A").replace(/,/g, "%2C");
function formatPrCheck(result, options = {}) {
  const lines = [];
  const gh = options.github === true;
  lines.push(
    `gate-check --pr-check: 差分の起点 ${result.mergeBase.slice(0, 12)}、PR が変えた段階: ${result.changedStages.join(", ") || "なし"}`
  );
  if (result.stages.length === 0) {
    lines.push(
      "判定記録（gates/gate-<n>.md）が無く、作業ブランチも stage-<n> ではないため、成果物と判定記録を検査しない"
    );
  }
  for (const s of result.stages) {
    lines.push(`段階 ${s.stage}: ${LEVEL[s.level]}（${why(s)}）`);
    if (gh && s.level !== "pass") {
      const command = s.level === "warn" ? "warning" : "error";
      const title = s.level === "warn" ? `再判定が要る段階: GATE-${s.stage}` : `GATE-${s.stage} が不合格`;
      lines.push(`::${command} title=${escapeProperty(title)}::${escapeData(stageMessage(s))}`);
    }
    const detail = s.error ?? (s.result ? formatText(s.result) : "");
    if (s.level !== "pass" && detail) {
      if (gh) lines.push(`::group::段階 ${s.stage} の検査の詳細`);
      lines.push(...detail.split("\n").map((l) => `  ${l}`));
      if (gh) lines.push("::endgroup::");
    }
  }
  if (result.postGateChecked) {
    lines.push(
      `判定の後の成果物の変更: ${result.postGate.length === 0 ? "合格" : "不合格（失敗）"}`
    );
    for (const f of result.postGate) {
      lines.push(`  - ${f.severity} ${f.code} ${f.message}`);
      if (gh) {
        const props = `file=${escapeProperty(f.file ?? "")},title=${escapeProperty("判定の後の成果物の変更")}`;
        lines.push(`::error ${props}::${escapeData(f.message)}`);
      }
    }
  }
  const warned = result.stages.filter((s) => s.level === "warn").map((s) => s.stage);
  lines.push(
    `結果: ${result.passed ? "合格" : "不合格"}${warned.length ? `（再判定が要る段階: ${warned.join(", ")}）` : ""}`
  );
  return lines.join("\n");
}
function summaryMarkdown(result) {
  const lines = ["## gate-check（成果物と判定記録）", ""];
  if (result.stages.length > 0) {
    lines.push("| 段階 | 結果 | 検査した理由 | 説明 |", "|---|---|---|---|");
    for (const s of result.stages) {
      const msg = s.level === "pass" ? "" : stageMessage(s).replace(/\|/g, "\\|");
      lines.push(`| ${s.stage} | ${LEVEL[s.level]} | ${why(s)} | ${msg} |`);
    }
  } else {
    lines.push("判定記録が無く、作業ブランチも stage-<n> ではないため、検査しない");
  }
  if (result.postGateChecked) {
    lines.push("", `判定の後の成果物の変更: ${result.postGate.length === 0 ? "合格" : "不合格"}`);
    for (const f of result.postGate) lines.push(`- ${f.message}`);
  }
  const warned = result.stages.filter((s) => s.level === "warn").map((s) => s.stage);
  if (warned.length > 0) {
    lines.push(
      "",
      `再判定が要る段階: ${warned.join(", ")}。この PR の失敗にはしない。段階に共通の進め方（.ccsdd/docs/reference/process/common.md）の「再判定」で再判定する`
    );
  }
  return `${lines.join("\n")}
`;
}

// gate-checker/src/record-state.ts
var MAIN_REF = "origin/main";
function blobOf(top, rev, path) {
  return git(top, ["rev-parse", "--verify", "--quiet", `${rev}:${path}`]);
}
function recordState(root, stage) {
  const top = gitTop(root);
  if (top === null) throw new ConfigError(`git のリポジトリではありません: ${root}`);
  if (!hasCommit(top, "HEAD")) throw new ConfigError("HEAD のコミットがありません");
  if (!hasCommit(top, MAIN_REF)) {
    throw new ConfigError(`${MAIN_REF} がありません（先に git fetch --prune origin を行う）`);
  }
  const prefix = git(root, ["rev-parse", "--show-prefix"]) ?? "";
  const path = `${prefix}gates/gate-${stage}.md`;
  const main2 = blobOf(top, MAIN_REF, path);
  const head = blobOf(top, "HEAD", path);
  if (main2 === null) return head === null ? "none" : "changed";
  if (head === null) return "removed";
  return head === main2 ? "merged" : "changed";
}

// gate-checker/src/cli.ts
var USAGE = `使い方: gate-check --stage <n> [--root <repo-path>] [オプション]
       gate-check --pr-check --base <rev> [--branch <name>] [--main] [--github] [--root <repo-path>]
       gate-check --stage <n> --record-state [--root <repo-path>]

段階 <n> の完了条件を対象リポジトリで検査し、gates/gate-<n>.result.json を書く。
不合格なら終了コード 1、引数・完了条件の誤りは 2。
--record では、判定が保留・No-Go なら成果物の不合格を合否に含めない。判定が規則の record.decisionsOmitted の値
（省略）なら、判定記録の記入欄・題・人の判定の項目だけを検査し、成果物と前の段階を検査しない。
--pr-check は、PR ごとの成果物と判定記録の検査を行う（--stage は要らない。結果 JSON は書かない）。
判定記録がある段階と --branch の stage-<n> の段階を --record で検査し、--base からの差分で変えた段階と
--branch の段階の不合格だけを失敗（終了コード 1）にする。ほかの段階の不合格は「再判定が要る段階」の警告にする。
--main では、判定記録が --base にある段階の成果物（docs/<段階番号 2 桁>-<英名>/）を変えて
判定記録を変えていなければ失敗にする。
--record-state は、origin/main と HEAD の gates/gate-<n>.md を比べて判定記録の状態を 1 語で出す
（none: どちらにも無い、merged: origin/main にあり HEAD と同じ、changed: HEAD にあり origin/main に無いか違う、
removed: origin/main にあり HEAD に無い）。取得はしない。出せれば 0、git のリポジトリでない・origin/main が無いなどは 2。

オプション:
  --stage <n>              段階番号（必須）
  --root <path>            対象リポジトリのルート（既定: カレントディレクトリ）
  --rules-dir <dir>        完了条件のディレクトリ（既定: この CLI の ../rules）
  --record                 判定記録 gates/gate-<n>.md も検査する（人の判定の記入後、CI で使う）
  --record-state           判定記録の状態（none、merged、changed、removed）を出す（--stage と --root とだけ使う。検査はしない）
  --subitem <ID>           合否を小項目 <ID> の成果物の検査と、その成果物の中の ID の指摘だけで決める（結果 JSON は書かない）
  --no-write               結果 JSON を書かない
  --json                   標準出力に結果 JSON を出す
  --export-inputs <dir>    入力記録の固定先を <dir>/<段階番号 2 桁>/<リポジトリ名>/<パス> に取り出す（検査はしない。取り出せなければ 1）
  --pr-body <file>         実装の PR の本文を検査する（--issue と併せて使う。成果物は検査しない）
  --issue <file>           Issue（gh issue view <番号> --json number,title,body の出力。comments も足すと依頼の取り込みの行を検査する）
  --request-issues <file>  --pr-body で、Issue のコメントの取り込みの行が指す依頼の Issue（gh issue view <番号> --json number,title,state,url の出力の配列）
  --defs-root <path>       --pr-body の ID の解決に、このディレクトリの成果物の定義も使う（例: 作業ブランチの取り出し先）
  --defs-ref <ref>         --pr-body の ID の解決に、--root のリポジトリの git の ref の成果物の定義も使う（例: origin/stage-<n>）
  --pr-check               PR ごとの成果物と判定記録の検査（下の 4 つと併せて使う）
  --base <rev>             差分の起点（PR では base の先端、main への push では push の前のコミット）
  --branch <name>          PR を出すブランチ（stage-<n> ならその段階も検査する）
  --main                   main への PR（判定の後の成果物の変更を検査する）
  --github                 GitHub Actions の注釈（::warning:: と ::error::）を出し、GITHUB_STEP_SUMMARY に要約を足す
  -h, --help              この説明
  -v, --version            バージョン

入力記録の固定先は https://github.com/<リポジトリ>.git から取得する（環境変数 CCSDD_INPUTS_BASE_URL で URL の先頭を差し替えられる）。`;
function defaultRulesDir() {
  return resolve(dirname3(fileURLToPath(import.meta.url)), "..", "rules");
}
var isDir = (path) => existsSync4(path) && statSync2(path).isDirectory();
function readArgFile(path, option) {
  if (!existsSync4(path)) throw new ConfigError(`${option} のファイルがありません: ${path}`);
  return readFileSync3(path, "utf8");
}
function main(argv, io = { out: console.log, err: console.error }) {
  let values;
  try {
    values = parse2(argv).values;
  } catch (e) {
    io.err(`${e.message}

${USAGE}`);
    return 2;
  }
  if (values.help) {
    io.out(USAGE);
    return 0;
  }
  if (values.version) {
    io.out(TOOL_VERSION);
    return 0;
  }
  const prCheckOnly = [values.base, values.branch, values.main, values.github].some(
    (v) => v !== void 0
  );
  if (values["pr-check"] || prCheckOnly) return mainPrCheck(values, io);
  const stage = Number(values.stage);
  if (!values.stage || !Number.isInteger(stage) || stage < 1 || stage > 12) {
    io.err(`--stage に 1〜12 の整数を指定してください

${USAGE}`);
    return 2;
  }
  for (const key of ["defs-root", "defs-ref", "request-issues"]) {
    if (values[key] !== void 0 && values["pr-body"] === void 0) {
      io.err(`--${key} は --pr-body と使います

${USAGE}`);
      return 2;
    }
  }
  if (values["defs-root"] !== void 0 && values["defs-ref"] !== void 0) {
    io.err(`--defs-root と --defs-ref は同時に指定できません

${USAGE}`);
    return 2;
  }
  if (values["record-state"]) return mainRecordState(values, stage, io);
  const prMode = values["pr-body"] !== void 0 || values.issue !== void 0;
  const exportMode = values["export-inputs"] !== void 0;
  const exclusive = [prMode, exportMode, values.record === true, values.subitem !== void 0];
  if (exclusive.filter(Boolean).length > 1) {
    io.err(`--pr-body、--export-inputs、--record、--subitem は同時に指定できません

${USAGE}`);
    return 2;
  }
  if (prMode && (values["pr-body"] === void 0 || values.issue === void 0)) {
    io.err(`--pr-body と --issue は併せて指定してください

${USAGE}`);
    return 2;
  }
  const root = resolve(values.root ?? ".");
  const rulesDir = resolve(values["rules-dir"] ?? defaultRulesDir());
  try {
    if (exportMode) {
      const r = runExportInputs({
        stage,
        root,
        rulesDir,
        outDir: resolve(values["export-inputs"] ?? "")
      });
      for (const e of r.exported) {
        io.out(`取り出し: ${e.repo}@${e.commit.slice(0, 7)} → ${e.dir}（${e.files} ファイル）`);
      }
      for (const e of r.errors) io.err(`取り出せません: ${e}`);
      return r.errors.length === 0 ? 0 : 1;
    }
    if (prMode) {
      const bodyFile = values["pr-body"] ?? "";
      const issueFile = values.issue ?? "";
      const requestsFile = values["request-issues"];
      const defsRoot = values["defs-root"];
      if (defsRoot !== void 0 && !isDir(defsRoot)) {
        throw new ConfigError(`--defs-root のディレクトリがありません: ${defsRoot}`);
      }
      const result2 = runPrBody({
        stage,
        root,
        rulesDir,
        defsRoot: defsRoot === void 0 ? void 0 : resolve(defsRoot),
        defsRef: values["defs-ref"],
        body: readArgFile(bodyFile, "--pr-body"),
        bodyFile,
        issue: parseIssueJson(readArgFile(issueFile, "--issue"), issueFile),
        requestIssues: requestsFile === void 0 ? void 0 : parseRequestIssuesJson(readArgFile(requestsFile, "--request-issues"), requestsFile)
      });
      io.out(values.json ? JSON.stringify(result2, null, 2) : formatText(result2));
      return result2.passed ? 0 : 1;
    }
    const { result, written } = runGate({
      stage,
      root,
      rulesDir,
      record: values.record ?? false,
      write: !(values["no-write"] ?? false),
      subitem: values.subitem
    });
    io.out(values.json ? JSON.stringify(result, null, 2) : formatText(result, written));
    return result.passed ? 0 : 1;
  } catch (e) {
    if (e instanceof ConfigError) {
      io.err(e.message);
      return 2;
    }
    throw e;
  }
}
function mainPrCheck(values, io) {
  if (!values["pr-check"] || values.base === void 0) {
    io.err(
      `--base、--branch、--main、--github は --pr-check と使い、--base は必須です

${USAGE}`
    );
    return 2;
  }
  const others = [
    "stage",
    "record",
    "record-state",
    "subitem",
    "no-write",
    "export-inputs",
    "pr-body",
    "issue",
    "request-issues",
    "defs-root",
    "defs-ref"
  ];
  if (others.some((k) => values[k] !== void 0)) {
    io.err(
      `--pr-check は ${others.map((k) => `--${k}`).join("、")} と同時に指定できません

${USAGE}`
    );
    return 2;
  }
  try {
    const result = runPrCheck({
      root: resolve(values.root ?? "."),
      rulesDir: resolve(values["rules-dir"] ?? defaultRulesDir()),
      base: values.base,
      branch: values.branch,
      toMain: values.main ?? false
    });
    const github = values.github ?? false;
    io.out(values.json ? JSON.stringify(result, null, 2) : formatPrCheck(result, { github }));
    const summary = process.env.GITHUB_STEP_SUMMARY;
    if (github && summary) appendFileSync(summary, summaryMarkdown(result), "utf8");
    return result.passed ? 0 : 1;
  } catch (e) {
    if (e instanceof ConfigError) {
      io.err(e.message);
      return 2;
    }
    throw e;
  }
}
function mainRecordState(values, stage, io) {
  const allowed = /* @__PURE__ */ new Set(["stage", "root", "record-state"]);
  const extra = Object.keys(values).filter(
    (k) => !allowed.has(k) && values[k] !== void 0
  );
  if (extra.length > 0) {
    io.err(
      `--record-state は --stage と --root とだけ使います（${extra.map((k) => `--${k}`).join("、")}）

${USAGE}`
    );
    return 2;
  }
  try {
    io.out(recordState(resolve(values.root ?? "."), stage));
    return 0;
  } catch (e) {
    if (e instanceof ConfigError) {
      io.err(e.message);
      return 2;
    }
    throw e;
  }
}
function parse2(argv) {
  return parseArgs({
    args: argv,
    strict: true,
    allowPositionals: false,
    options: {
      stage: { type: "string" },
      root: { type: "string" },
      "rules-dir": { type: "string" },
      record: { type: "boolean" },
      "record-state": { type: "boolean" },
      subitem: { type: "string" },
      "no-write": { type: "boolean" },
      json: { type: "boolean" },
      "export-inputs": { type: "string" },
      "pr-body": { type: "string" },
      issue: { type: "string" },
      "request-issues": { type: "string" },
      "defs-root": { type: "string" },
      "defs-ref": { type: "string" },
      "pr-check": { type: "boolean" },
      base: { type: "string" },
      branch: { type: "string" },
      main: { type: "boolean" },
      github: { type: "boolean" },
      help: { type: "boolean", short: "h" },
      version: { type: "boolean", short: "v" }
    }
  });
}
function isEntryPoint() {
  try {
    const invoked = process.argv[1];
    return invoked !== void 0 && realpathSync(invoked) === realpathSync(fileURLToPath(import.meta.url));
  } catch {
    return false;
  }
}
if (isEntryPoint()) process.exitCode = main(process.argv.slice(2));
export {
  USAGE,
  defaultRulesDir,
  main
};
