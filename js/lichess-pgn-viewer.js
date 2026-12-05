var LichessPgnViewer = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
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
  var __toCommonJS = (mod2) => __copyProps(__defProp({}, "__esModule", { value: true }), mod2);

  // node_modules/@lichess-org/pgn-viewer/dist/main.js
  var main_exports = {};
  __export(main_exports, {
    default: () => start4
  });

  // node_modules/snabbdom/build/htmldomapi.js
  function createElement(tagName2, options) {
    return document.createElement(tagName2, options);
  }
  function createElementNS(namespaceURI, qualifiedName, options) {
    return document.createElementNS(namespaceURI, qualifiedName, options);
  }
  function createDocumentFragment() {
    return parseFragment(document.createDocumentFragment());
  }
  function createTextNode(text) {
    return document.createTextNode(text);
  }
  function createComment(text) {
    return document.createComment(text);
  }
  function insertBefore(parentNode2, newNode, referenceNode) {
    if (isDocumentFragment(parentNode2)) {
      let node = parentNode2;
      while (node && isDocumentFragment(node)) {
        const fragment2 = parseFragment(node);
        node = fragment2.parent;
      }
      parentNode2 = node !== null && node !== void 0 ? node : parentNode2;
    }
    if (isDocumentFragment(newNode)) {
      newNode = parseFragment(newNode, parentNode2);
    }
    if (referenceNode && isDocumentFragment(referenceNode)) {
      referenceNode = parseFragment(referenceNode).firstChildNode;
    }
    parentNode2.insertBefore(newNode, referenceNode);
  }
  function removeChild(node, child) {
    node.removeChild(child);
  }
  function appendChild(node, child) {
    if (isDocumentFragment(child)) {
      child = parseFragment(child, node);
    }
    node.appendChild(child);
  }
  function parentNode(node) {
    if (isDocumentFragment(node)) {
      while (node && isDocumentFragment(node)) {
        const fragment2 = parseFragment(node);
        node = fragment2.parent;
      }
      return node !== null && node !== void 0 ? node : null;
    }
    return node.parentNode;
  }
  function nextSibling(node) {
    var _a;
    if (isDocumentFragment(node)) {
      const fragment2 = parseFragment(node);
      const parent = parentNode(fragment2);
      if (parent && fragment2.lastChildNode) {
        const children = Array.from(parent.childNodes);
        const index = children.indexOf(fragment2.lastChildNode);
        return (_a = children[index + 1]) !== null && _a !== void 0 ? _a : null;
      }
      return null;
    }
    return node.nextSibling;
  }
  function tagName(elm) {
    return elm.tagName;
  }
  function setTextContent(node, text) {
    node.textContent = text;
  }
  function getTextContent(node) {
    return node.textContent;
  }
  function isElement(node) {
    return node.nodeType === 1;
  }
  function isText(node) {
    return node.nodeType === 3;
  }
  function isComment(node) {
    return node.nodeType === 8;
  }
  function isDocumentFragment(node) {
    return node.nodeType === 11;
  }
  function parseFragment(fragmentNode, parentNode2) {
    var _a, _b, _c;
    const fragment2 = fragmentNode;
    (_a = fragment2.parent) !== null && _a !== void 0 ? _a : fragment2.parent = parentNode2 !== null && parentNode2 !== void 0 ? parentNode2 : null;
    (_b = fragment2.firstChildNode) !== null && _b !== void 0 ? _b : fragment2.firstChildNode = fragmentNode.firstChild;
    (_c = fragment2.lastChildNode) !== null && _c !== void 0 ? _c : fragment2.lastChildNode = fragmentNode.lastChild;
    return fragment2;
  }
  var htmlDomApi = {
    createElement,
    createElementNS,
    createTextNode,
    createDocumentFragment,
    createComment,
    insertBefore,
    removeChild,
    appendChild,
    parentNode,
    nextSibling,
    tagName,
    setTextContent,
    getTextContent,
    isElement,
    isText,
    isComment,
    isDocumentFragment
  };

  // node_modules/snabbdom/build/vnode.js
  function vnode(sel, data, children, text, elm) {
    const key = data === void 0 ? void 0 : data.key;
    return { sel, data, children, text, elm, key };
  }

  // node_modules/snabbdom/build/is.js
  var array = Array.isArray;
  function primitive(s) {
    return typeof s === "string" || typeof s === "number" || s instanceof String || s instanceof Number;
  }

  // node_modules/snabbdom/build/init.js
  function isUndef(s) {
    return s === void 0;
  }
  function isDef(s) {
    return s !== void 0;
  }
  var emptyNode = vnode("", {}, [], void 0, void 0);
  function sameVnode(vnode1, vnode2) {
    var _a, _b;
    const isSameKey = vnode1.key === vnode2.key;
    const isSameIs = ((_a = vnode1.data) === null || _a === void 0 ? void 0 : _a.is) === ((_b = vnode2.data) === null || _b === void 0 ? void 0 : _b.is);
    const isSameSel = vnode1.sel === vnode2.sel;
    const isSameTextOrFragment = !vnode1.sel && vnode1.sel === vnode2.sel ? typeof vnode1.text === typeof vnode2.text : true;
    return isSameSel && isSameKey && isSameIs && isSameTextOrFragment;
  }
  function documentFragmentIsNotSupported() {
    throw new Error("The document fragment is not supported on this platform.");
  }
  function isElement2(api, vnode2) {
    return api.isElement(vnode2);
  }
  function isDocumentFragment2(api, vnode2) {
    return api.isDocumentFragment(vnode2);
  }
  function createKeyToOldIdx(children, beginIdx, endIdx) {
    var _a;
    const map = {};
    for (let i = beginIdx; i <= endIdx; ++i) {
      const key = (_a = children[i]) === null || _a === void 0 ? void 0 : _a.key;
      if (key !== void 0) {
        map[key] = i;
      }
    }
    return map;
  }
  var hooks = [
    "create",
    "update",
    "remove",
    "destroy",
    "pre",
    "post"
  ];
  function init(modules, domApi, options) {
    const cbs = {
      create: [],
      update: [],
      remove: [],
      destroy: [],
      pre: [],
      post: []
    };
    const api = domApi !== void 0 ? domApi : htmlDomApi;
    for (const hook of hooks) {
      for (const module of modules) {
        const currentHook = module[hook];
        if (currentHook !== void 0) {
          cbs[hook].push(currentHook);
        }
      }
    }
    function emptyNodeAt(elm) {
      const id = elm.id ? "#" + elm.id : "";
      const classes = elm.getAttribute("class");
      const c = classes ? "." + classes.split(" ").join(".") : "";
      return vnode(api.tagName(elm).toLowerCase() + id + c, {}, [], void 0, elm);
    }
    function emptyDocumentFragmentAt(frag) {
      return vnode(void 0, {}, [], void 0, frag);
    }
    function createRmCb(childElm, listeners) {
      return function rmCb() {
        if (--listeners === 0) {
          const parent = api.parentNode(childElm);
          api.removeChild(parent, childElm);
        }
      };
    }
    function createElm(vnode2, insertedVnodeQueue) {
      var _a, _b, _c, _d;
      let i;
      let data = vnode2.data;
      if (data !== void 0) {
        const init2 = (_a = data.hook) === null || _a === void 0 ? void 0 : _a.init;
        if (isDef(init2)) {
          init2(vnode2);
          data = vnode2.data;
        }
      }
      const children = vnode2.children;
      const sel = vnode2.sel;
      if (sel === "!") {
        if (isUndef(vnode2.text)) {
          vnode2.text = "";
        }
        vnode2.elm = api.createComment(vnode2.text);
      } else if (sel !== void 0) {
        const hashIdx = sel.indexOf("#");
        const dotIdx = sel.indexOf(".", hashIdx);
        const hash2 = hashIdx > 0 ? hashIdx : sel.length;
        const dot = dotIdx > 0 ? dotIdx : sel.length;
        const tag = hashIdx !== -1 || dotIdx !== -1 ? sel.slice(0, Math.min(hash2, dot)) : sel;
        const elm = vnode2.elm = isDef(data) && isDef(i = data.ns) ? api.createElementNS(i, tag, data) : api.createElement(tag, data);
        if (hash2 < dot)
          elm.setAttribute("id", sel.slice(hash2 + 1, dot));
        if (dotIdx > 0)
          elm.setAttribute("class", sel.slice(dot + 1).replace(/\./g, " "));
        for (i = 0; i < cbs.create.length; ++i)
          cbs.create[i](emptyNode, vnode2);
        if (array(children)) {
          for (i = 0; i < children.length; ++i) {
            const ch = children[i];
            if (ch != null) {
              api.appendChild(elm, createElm(ch, insertedVnodeQueue));
            }
          }
        } else if (primitive(vnode2.text)) {
          api.appendChild(elm, api.createTextNode(vnode2.text));
        }
        const hook = vnode2.data.hook;
        if (isDef(hook)) {
          (_b = hook.create) === null || _b === void 0 ? void 0 : _b.call(hook, emptyNode, vnode2);
          if (hook.insert) {
            insertedVnodeQueue.push(vnode2);
          }
        }
      } else if (((_c = options === null || options === void 0 ? void 0 : options.experimental) === null || _c === void 0 ? void 0 : _c.fragments) && vnode2.children) {
        vnode2.elm = ((_d = api.createDocumentFragment) !== null && _d !== void 0 ? _d : documentFragmentIsNotSupported)();
        for (i = 0; i < cbs.create.length; ++i)
          cbs.create[i](emptyNode, vnode2);
        for (i = 0; i < vnode2.children.length; ++i) {
          const ch = vnode2.children[i];
          if (ch != null) {
            api.appendChild(vnode2.elm, createElm(ch, insertedVnodeQueue));
          }
        }
      } else {
        vnode2.elm = api.createTextNode(vnode2.text);
      }
      return vnode2.elm;
    }
    function addVnodes(parentElm, before, vnodes, startIdx, endIdx, insertedVnodeQueue) {
      for (; startIdx <= endIdx; ++startIdx) {
        const ch = vnodes[startIdx];
        if (ch != null) {
          api.insertBefore(parentElm, createElm(ch, insertedVnodeQueue), before);
        }
      }
    }
    function invokeDestroyHook(vnode2) {
      var _a, _b;
      const data = vnode2.data;
      if (data !== void 0) {
        (_b = (_a = data === null || data === void 0 ? void 0 : data.hook) === null || _a === void 0 ? void 0 : _a.destroy) === null || _b === void 0 ? void 0 : _b.call(_a, vnode2);
        for (let i = 0; i < cbs.destroy.length; ++i)
          cbs.destroy[i](vnode2);
        if (vnode2.children !== void 0) {
          for (let j = 0; j < vnode2.children.length; ++j) {
            const child = vnode2.children[j];
            if (child != null && typeof child !== "string") {
              invokeDestroyHook(child);
            }
          }
        }
      }
    }
    function removeVnodes(parentElm, vnodes, startIdx, endIdx) {
      var _a, _b;
      for (; startIdx <= endIdx; ++startIdx) {
        let listeners;
        let rm;
        const ch = vnodes[startIdx];
        if (ch != null) {
          if (isDef(ch.sel)) {
            invokeDestroyHook(ch);
            listeners = cbs.remove.length + 1;
            rm = createRmCb(ch.elm, listeners);
            for (let i = 0; i < cbs.remove.length; ++i)
              cbs.remove[i](ch, rm);
            const removeHook = (_b = (_a = ch === null || ch === void 0 ? void 0 : ch.data) === null || _a === void 0 ? void 0 : _a.hook) === null || _b === void 0 ? void 0 : _b.remove;
            if (isDef(removeHook)) {
              removeHook(ch, rm);
            } else {
              rm();
            }
          } else if (ch.children) {
            invokeDestroyHook(ch);
            removeVnodes(parentElm, ch.children, 0, ch.children.length - 1);
          } else {
            api.removeChild(parentElm, ch.elm);
          }
        }
      }
    }
    function updateChildren(parentElm, oldCh, newCh, insertedVnodeQueue) {
      let oldStartIdx = 0;
      let newStartIdx = 0;
      let oldEndIdx = oldCh.length - 1;
      let oldStartVnode = oldCh[0];
      let oldEndVnode = oldCh[oldEndIdx];
      let newEndIdx = newCh.length - 1;
      let newStartVnode = newCh[0];
      let newEndVnode = newCh[newEndIdx];
      let oldKeyToIdx;
      let idxInOld;
      let elmToMove;
      let before;
      while (oldStartIdx <= oldEndIdx && newStartIdx <= newEndIdx) {
        if (oldStartVnode == null) {
          oldStartVnode = oldCh[++oldStartIdx];
        } else if (oldEndVnode == null) {
          oldEndVnode = oldCh[--oldEndIdx];
        } else if (newStartVnode == null) {
          newStartVnode = newCh[++newStartIdx];
        } else if (newEndVnode == null) {
          newEndVnode = newCh[--newEndIdx];
        } else if (sameVnode(oldStartVnode, newStartVnode)) {
          patchVnode(oldStartVnode, newStartVnode, insertedVnodeQueue);
          oldStartVnode = oldCh[++oldStartIdx];
          newStartVnode = newCh[++newStartIdx];
        } else if (sameVnode(oldEndVnode, newEndVnode)) {
          patchVnode(oldEndVnode, newEndVnode, insertedVnodeQueue);
          oldEndVnode = oldCh[--oldEndIdx];
          newEndVnode = newCh[--newEndIdx];
        } else if (sameVnode(oldStartVnode, newEndVnode)) {
          patchVnode(oldStartVnode, newEndVnode, insertedVnodeQueue);
          api.insertBefore(parentElm, oldStartVnode.elm, api.nextSibling(oldEndVnode.elm));
          oldStartVnode = oldCh[++oldStartIdx];
          newEndVnode = newCh[--newEndIdx];
        } else if (sameVnode(oldEndVnode, newStartVnode)) {
          patchVnode(oldEndVnode, newStartVnode, insertedVnodeQueue);
          api.insertBefore(parentElm, oldEndVnode.elm, oldStartVnode.elm);
          oldEndVnode = oldCh[--oldEndIdx];
          newStartVnode = newCh[++newStartIdx];
        } else {
          if (oldKeyToIdx === void 0) {
            oldKeyToIdx = createKeyToOldIdx(oldCh, oldStartIdx, oldEndIdx);
          }
          idxInOld = oldKeyToIdx[newStartVnode.key];
          if (isUndef(idxInOld)) {
            api.insertBefore(parentElm, createElm(newStartVnode, insertedVnodeQueue), oldStartVnode.elm);
          } else {
            elmToMove = oldCh[idxInOld];
            if (elmToMove.sel !== newStartVnode.sel) {
              api.insertBefore(parentElm, createElm(newStartVnode, insertedVnodeQueue), oldStartVnode.elm);
            } else {
              patchVnode(elmToMove, newStartVnode, insertedVnodeQueue);
              oldCh[idxInOld] = void 0;
              api.insertBefore(parentElm, elmToMove.elm, oldStartVnode.elm);
            }
          }
          newStartVnode = newCh[++newStartIdx];
        }
      }
      if (newStartIdx <= newEndIdx) {
        before = newCh[newEndIdx + 1] == null ? null : newCh[newEndIdx + 1].elm;
        addVnodes(parentElm, before, newCh, newStartIdx, newEndIdx, insertedVnodeQueue);
      }
      if (oldStartIdx <= oldEndIdx) {
        removeVnodes(parentElm, oldCh, oldStartIdx, oldEndIdx);
      }
    }
    function patchVnode(oldVnode, vnode2, insertedVnodeQueue) {
      var _a, _b, _c, _d, _e, _f, _g, _h;
      const hook = (_a = vnode2.data) === null || _a === void 0 ? void 0 : _a.hook;
      (_b = hook === null || hook === void 0 ? void 0 : hook.prepatch) === null || _b === void 0 ? void 0 : _b.call(hook, oldVnode, vnode2);
      const elm = vnode2.elm = oldVnode.elm;
      if (oldVnode === vnode2)
        return;
      if (vnode2.data !== void 0 || isDef(vnode2.text) && vnode2.text !== oldVnode.text) {
        (_c = vnode2.data) !== null && _c !== void 0 ? _c : vnode2.data = {};
        (_d = oldVnode.data) !== null && _d !== void 0 ? _d : oldVnode.data = {};
        for (let i = 0; i < cbs.update.length; ++i)
          cbs.update[i](oldVnode, vnode2);
        (_g = (_f = (_e = vnode2.data) === null || _e === void 0 ? void 0 : _e.hook) === null || _f === void 0 ? void 0 : _f.update) === null || _g === void 0 ? void 0 : _g.call(_f, oldVnode, vnode2);
      }
      const oldCh = oldVnode.children;
      const ch = vnode2.children;
      if (isUndef(vnode2.text)) {
        if (isDef(oldCh) && isDef(ch)) {
          if (oldCh !== ch)
            updateChildren(elm, oldCh, ch, insertedVnodeQueue);
        } else if (isDef(ch)) {
          if (isDef(oldVnode.text))
            api.setTextContent(elm, "");
          addVnodes(elm, null, ch, 0, ch.length - 1, insertedVnodeQueue);
        } else if (isDef(oldCh)) {
          removeVnodes(elm, oldCh, 0, oldCh.length - 1);
        } else if (isDef(oldVnode.text)) {
          api.setTextContent(elm, "");
        }
      } else if (oldVnode.text !== vnode2.text) {
        if (isDef(oldCh)) {
          removeVnodes(elm, oldCh, 0, oldCh.length - 1);
        }
        api.setTextContent(elm, vnode2.text);
      }
      (_h = hook === null || hook === void 0 ? void 0 : hook.postpatch) === null || _h === void 0 ? void 0 : _h.call(hook, oldVnode, vnode2);
    }
    return function patch(oldVnode, vnode2) {
      let i, elm, parent;
      const insertedVnodeQueue = [];
      for (i = 0; i < cbs.pre.length; ++i)
        cbs.pre[i]();
      if (isElement2(api, oldVnode)) {
        oldVnode = emptyNodeAt(oldVnode);
      } else if (isDocumentFragment2(api, oldVnode)) {
        oldVnode = emptyDocumentFragmentAt(oldVnode);
      }
      if (sameVnode(oldVnode, vnode2)) {
        patchVnode(oldVnode, vnode2, insertedVnodeQueue);
      } else {
        elm = oldVnode.elm;
        parent = api.parentNode(elm);
        createElm(vnode2, insertedVnodeQueue);
        if (parent !== null) {
          api.insertBefore(parent, vnode2.elm, api.nextSibling(elm));
          removeVnodes(parent, [oldVnode], 0, 0);
        }
      }
      for (i = 0; i < insertedVnodeQueue.length; ++i) {
        insertedVnodeQueue[i].data.hook.insert(insertedVnodeQueue[i]);
      }
      for (i = 0; i < cbs.post.length; ++i)
        cbs.post[i]();
      return vnode2;
    };
  }

  // node_modules/snabbdom/build/h.js
  function addNS(data, children, sel) {
    data.ns = "http://www.w3.org/2000/svg";
    if (sel !== "foreignObject" && children !== void 0) {
      for (let i = 0; i < children.length; ++i) {
        const child = children[i];
        if (typeof child === "string")
          continue;
        const childData = child.data;
        if (childData !== void 0) {
          addNS(childData, child.children, child.sel);
        }
      }
    }
  }
  function h(sel, b, c) {
    let data = {};
    let children;
    let text;
    let i;
    if (c !== void 0) {
      if (b !== null) {
        data = b;
      }
      if (array(c)) {
        children = c;
      } else if (primitive(c)) {
        text = c.toString();
      } else if (c && c.sel) {
        children = [c];
      }
    } else if (b !== void 0 && b !== null) {
      if (array(b)) {
        children = b;
      } else if (primitive(b)) {
        text = b.toString();
      } else if (b && b.sel) {
        children = [b];
      } else {
        data = b;
      }
    }
    if (children !== void 0) {
      for (i = 0; i < children.length; ++i) {
        if (primitive(children[i]))
          children[i] = vnode(void 0, void 0, void 0, children[i], void 0);
      }
    }
    if (sel[0] === "s" && sel[1] === "v" && sel[2] === "g" && (sel.length === 3 || sel[3] === "." || sel[3] === "#")) {
      addNS(data, children, sel);
    }
    return vnode(sel, data, children, text, void 0);
  }

  // node_modules/snabbdom/build/modules/attributes.js
  var xlinkNS = "http://www.w3.org/1999/xlink";
  var xmlNS = "http://www.w3.org/XML/1998/namespace";
  var colonChar = 58;
  var xChar = 120;
  function updateAttrs(oldVnode, vnode2) {
    let key;
    const elm = vnode2.elm;
    let oldAttrs = oldVnode.data.attrs;
    let attrs = vnode2.data.attrs;
    if (!oldAttrs && !attrs)
      return;
    if (oldAttrs === attrs)
      return;
    oldAttrs = oldAttrs || {};
    attrs = attrs || {};
    for (key in attrs) {
      const cur = attrs[key];
      const old = oldAttrs[key];
      if (old !== cur) {
        if (cur === true) {
          elm.setAttribute(key, "");
        } else if (cur === false) {
          elm.removeAttribute(key);
        } else {
          if (key.charCodeAt(0) !== xChar) {
            elm.setAttribute(key, cur);
          } else if (key.charCodeAt(3) === colonChar) {
            elm.setAttributeNS(xmlNS, key, cur);
          } else if (key.charCodeAt(5) === colonChar) {
            elm.setAttributeNS(xlinkNS, key, cur);
          } else {
            elm.setAttribute(key, cur);
          }
        }
      }
    }
    for (key in oldAttrs) {
      if (!(key in attrs)) {
        elm.removeAttribute(key);
      }
    }
  }
  var attributesModule = {
    create: updateAttrs,
    update: updateAttrs
  };

  // node_modules/snabbdom/build/modules/class.js
  function updateClass(oldVnode, vnode2) {
    let cur;
    let name;
    const elm = vnode2.elm;
    let oldClass = oldVnode.data.class;
    let klass = vnode2.data.class;
    if (!oldClass && !klass)
      return;
    if (oldClass === klass)
      return;
    oldClass = oldClass || {};
    klass = klass || {};
    for (name in oldClass) {
      if (oldClass[name] && !Object.prototype.hasOwnProperty.call(klass, name)) {
        elm.classList.remove(name);
      }
    }
    for (name in klass) {
      cur = klass[name];
      if (cur !== oldClass[name]) {
        elm.classList[cur ? "add" : "remove"](name);
      }
    }
  }
  var classModule = { create: updateClass, update: updateClass };

  // node_modules/@lichess-org/pgn-viewer/dist/config.js
  var defaults = {
    pgn: "*",
    // the PGN to render
    fen: void 0,
    // initial FEN, will append [FEN "initial FEN"] to the PGN
    showPlayers: "auto",
    // show the players above and under the board
    showClocks: true,
    // show the clocks alongside the players
    showMoves: "auto",
    // false | "right" | "bottom" | auto. "auto" uses media queries
    showControls: true,
    // show the [prev, menu, next] buttons
    maxGlyphs: 4,
    // maximum number of glyphs to show on the board, 0 to disable them
    showRepetitions: true,
    // show repeated positions in movelist and possibly as annotation depending on `maxGlyphs` when the game ended in a threefold/fivefold repetition
    scrollToMove: true,
    // enable scrolling through moves with a mouse wheel
    keyboardToMove: true,
    // enable keyboard navigation through moves
    orientation: void 0,
    // orientation of the board. Undefined to use the Orientation PGN tag.
    initialPly: 0,
    // current position to display. Can be a number, or "last"
    chessground: {},
    // chessground configuration https://github.com/lichess-org/chessground/blob/master/src/config.ts#L7
    drawArrows: true,
    // allow mouse users to draw volatile arrows on the board. Disable for little perf boost
    menu: {
      getPgn: {
        enabled: true,
        // enable the "Get PGN" menu entry
        fileName: void 0
        // name of the file when user clicks "Download PGN". Leave empty for automatic name.
      },
      practiceWithComputer: {
        enabled: true
      },
      analysisBoard: {
        enabled: true
      }
    },
    lichess: "https://lichess.org",
    // support for Lichess games, with links to the game and players. Set to false to disable.
    classes: void 0
    // CSS classes to set on the root element. Defaults to the element classes before being replaced by LPV.
  };
  function Config(element, cfg) {
    const opts = { ...defaults };
    deepMerge(opts, cfg);
    if (opts.fen)
      opts.pgn = `[FEN "${opts.fen}"]
${opts.pgn}`;
    if (!opts.classes)
      opts.classes = element.className;
    return opts;
  }
  function deepMerge(base, extend) {
    for (const key in extend) {
      if (typeof extend[key] !== "undefined") {
        if (isPlainObject(base[key]) && isPlainObject(extend[key]))
          deepMerge(base[key], extend[key]);
        else
          base[key] = extend[key];
      }
    }
  }
  function isPlainObject(o) {
    if (typeof o !== "object" || o === null)
      return false;
    const proto = Object.getPrototypeOf(o);
    return proto === Object.prototype || proto === null;
  }

  // node_modules/@lichess-org/chessground/dist/types.js
  var colors = ["white", "black"];
  var files = ["a", "b", "c", "d", "e", "f", "g", "h"];
  var ranks = ["1", "2", "3", "4", "5", "6", "7", "8"];

  // node_modules/@lichess-org/chessground/dist/util.js
  var invRanks = [...ranks].reverse();
  var allKeys = files.flatMap((f) => ranks.map((r) => f + r));
  var pos2key = (pos) => pos.every((x) => x >= 0 && x <= 7) ? allKeys[8 * pos[0] + pos[1]] : void 0;
  var pos2keyUnsafe = (pos) => pos2key(pos);
  var key2pos = (k) => [k.charCodeAt(0) - 97, k.charCodeAt(1) - 49];
  var uciToMove = (uci) => {
    if (!uci)
      return void 0;
    if (uci[1] === "@")
      return [uci.slice(2, 4)];
    return [uci.slice(0, 2), uci.slice(2, 4)];
  };
  var allPos = allKeys.map(key2pos);
  var allPosAndKey = allKeys.map((key, i) => ({ key, pos: allPos[i] }));
  function memo(f) {
    let v;
    const ret = () => {
      if (v === void 0)
        v = f();
      return v;
    };
    ret.clear = () => {
      v = void 0;
    };
    return ret;
  }
  var timer = () => {
    let startAt;
    return {
      start() {
        startAt = performance.now();
      },
      cancel() {
        startAt = void 0;
      },
      stop() {
        if (!startAt)
          return 0;
        const time = performance.now() - startAt;
        startAt = void 0;
        return time;
      }
    };
  };
  var opposite = (c) => c === "white" ? "black" : "white";
  var distanceSq = (pos1, pos2) => (pos1[0] - pos2[0]) ** 2 + (pos1[1] - pos2[1]) ** 2;
  var samePiece = (p1, p2) => p1.role === p2.role && p1.color === p2.color;
  var samePos = (p1, p2) => p1[0] === p2[0] && p1[1] === p2[1];
  var posToTranslate = (bounds) => (pos, asWhite) => [
    (asWhite ? pos[0] : 7 - pos[0]) * bounds.width / 8,
    (asWhite ? 7 - pos[1] : pos[1]) * bounds.height / 8
  ];
  var translate = (el, pos) => {
    el.style.transform = `translate(${pos[0]}px,${pos[1]}px)`;
  };
  var translateAndScale = (el, pos, scale = 1) => {
    el.style.transform = `translate(${pos[0]}px,${pos[1]}px) scale(${scale})`;
  };
  var setVisible = (el, v) => {
    el.style.display = v ? "" : "none";
  };
  var eventPosition = (e) => {
    if (e.clientX || e.clientX === 0)
      return [e.clientX, e.clientY];
    if (e.targetTouches?.[0])
      return [e.targetTouches[0].clientX, e.targetTouches[0].clientY];
    return void 0;
  };
  var isFireMac = memo(() => !("ontouchstart" in window) && ["macintosh", "firefox"].every((x) => navigator.userAgent.toLowerCase().includes(x)));
  var isRightButton = (e) => e.button === 2 && !(e.ctrlKey && isFireMac());
  var createEl = (tagName2, className) => {
    const el = document.createElement(tagName2);
    if (className)
      el.className = className;
    return el;
  };
  function computeSquareCenter(key, asWhite, bounds) {
    const pos = key2pos(key);
    if (!asWhite) {
      pos[0] = 7 - pos[0];
      pos[1] = 7 - pos[1];
    }
    return [
      bounds.left + bounds.width * pos[0] / 8 + bounds.width / 16,
      bounds.top + bounds.height * (7 - pos[1]) / 8 + bounds.height / 16
    ];
  }
  var diff = (a, b) => Math.abs(a - b);
  var knightDir = (x1, y1, x2, y2) => diff(x1, x2) * diff(y1, y2) === 2;
  var rookDir = (x1, y1, x2, y2) => x1 === x2 !== (y1 === y2);
  var bishopDir = (x1, y1, x2, y2) => diff(x1, x2) === diff(y1, y2) && x1 !== x2;
  var queenDir = (x1, y1, x2, y2) => rookDir(x1, y1, x2, y2) || bishopDir(x1, y1, x2, y2);
  var kingDirNonCastling = (x1, y1, x2, y2) => Math.max(diff(x1, x2), diff(y1, y2)) === 1;
  var pawnDirAdvance = (x1, y1, x2, y2, isDirectionUp) => {
    const step2 = isDirectionUp ? 1 : -1;
    return x1 === x2 && (y2 === y1 + step2 || // allow 2 squares from first two ranks, for horde
    y2 === y1 + 2 * step2 && (isDirectionUp ? y1 <= 1 : y1 >= 6));
  };
  var squaresBetween = (x1, y1, x2, y2) => {
    const dx = x2 - x1;
    const dy = y2 - y1;
    if (dx && dy && Math.abs(dx) !== Math.abs(dy))
      return [];
    const stepX = Math.sign(dx), stepY = Math.sign(dy);
    const squares = [];
    let x = x1 + stepX, y = y1 + stepY;
    while (x !== x2 || y !== y2) {
      squares.push([x, y]);
      x += stepX;
      y += stepY;
    }
    return squares.map(pos2key).filter((k) => k !== void 0);
  };

  // node_modules/chessops/dist/types.js
  var FILE_NAMES = ["a", "b", "c", "d", "e", "f", "g", "h"];
  var RANK_NAMES = ["1", "2", "3", "4", "5", "6", "7", "8"];
  var COLORS = ["white", "black"];
  var ROLES = ["pawn", "knight", "bishop", "rook", "queen", "king"];
  var CASTLING_SIDES = ["a", "h"];
  var isDrop = (v) => "role" in v;

  // node_modules/chessops/dist/util.js
  var defined = (v) => v !== void 0;
  var opposite2 = (color) => color === "white" ? "black" : "white";
  var squareRank = (square) => square >> 3;
  var squareFile = (square) => square & 7;
  var squareFromCoords = (file, rank) => 0 <= file && file < 8 && 0 <= rank && rank < 8 ? file + 8 * rank : void 0;
  var roleToChar = (role) => {
    switch (role) {
      case "pawn":
        return "p";
      case "knight":
        return "n";
      case "bishop":
        return "b";
      case "rook":
        return "r";
      case "queen":
        return "q";
      case "king":
        return "k";
    }
  };
  function charToRole(ch) {
    switch (ch.toLowerCase()) {
      case "p":
        return "pawn";
      case "n":
        return "knight";
      case "b":
        return "bishop";
      case "r":
        return "rook";
      case "q":
        return "queen";
      case "k":
        return "king";
      default:
        return;
    }
  }
  function parseSquare(str) {
    if (str.length !== 2)
      return;
    return squareFromCoords(str.charCodeAt(0) - "a".charCodeAt(0), str.charCodeAt(1) - "1".charCodeAt(0));
  }
  var makeSquare = (square) => FILE_NAMES[squareFile(square)] + RANK_NAMES[squareRank(square)];
  var makeUci = (move3) => isDrop(move3) ? `${roleToChar(move3.role).toUpperCase()}@${makeSquare(move3.to)}` : makeSquare(move3.from) + makeSquare(move3.to) + (move3.promotion ? roleToChar(move3.promotion) : "");
  var kingCastlesTo = (color, side) => color === "white" ? side === "a" ? 2 : 6 : side === "a" ? 58 : 62;
  var rookCastlesTo = (color, side) => color === "white" ? side === "a" ? 3 : 5 : side === "a" ? 59 : 61;

  // node_modules/chessops/dist/squareSet.js
  var popcnt32 = (n) => {
    n = n - (n >>> 1 & 1431655765);
    n = (n & 858993459) + (n >>> 2 & 858993459);
    return Math.imul(n + (n >>> 4) & 252645135, 16843009) >> 24;
  };
  var bswap32 = (n) => {
    n = n >>> 8 & 16711935 | (n & 16711935) << 8;
    return n >>> 16 & 65535 | (n & 65535) << 16;
  };
  var rbit32 = (n) => {
    n = n >>> 1 & 1431655765 | (n & 1431655765) << 1;
    n = n >>> 2 & 858993459 | (n & 858993459) << 2;
    n = n >>> 4 & 252645135 | (n & 252645135) << 4;
    return bswap32(n);
  };
  var SquareSet = class _SquareSet {
    constructor(lo, hi) {
      this.lo = lo | 0;
      this.hi = hi | 0;
    }
    static fromSquare(square) {
      return square >= 32 ? new _SquareSet(0, 1 << square - 32) : new _SquareSet(1 << square, 0);
    }
    static fromRank(rank) {
      return new _SquareSet(255, 0).shl64(8 * rank);
    }
    static fromFile(file) {
      return new _SquareSet(16843009 << file, 16843009 << file);
    }
    static empty() {
      return new _SquareSet(0, 0);
    }
    static full() {
      return new _SquareSet(4294967295, 4294967295);
    }
    static corners() {
      return new _SquareSet(129, 2164260864);
    }
    static center() {
      return new _SquareSet(402653184, 24);
    }
    static backranks() {
      return new _SquareSet(255, 4278190080);
    }
    static backrank(color) {
      return color === "white" ? new _SquareSet(255, 0) : new _SquareSet(0, 4278190080);
    }
    static lightSquares() {
      return new _SquareSet(1437226410, 1437226410);
    }
    static darkSquares() {
      return new _SquareSet(2857740885, 2857740885);
    }
    complement() {
      return new _SquareSet(~this.lo, ~this.hi);
    }
    xor(other) {
      return new _SquareSet(this.lo ^ other.lo, this.hi ^ other.hi);
    }
    union(other) {
      return new _SquareSet(this.lo | other.lo, this.hi | other.hi);
    }
    intersect(other) {
      return new _SquareSet(this.lo & other.lo, this.hi & other.hi);
    }
    diff(other) {
      return new _SquareSet(this.lo & ~other.lo, this.hi & ~other.hi);
    }
    intersects(other) {
      return this.intersect(other).nonEmpty();
    }
    isDisjoint(other) {
      return this.intersect(other).isEmpty();
    }
    supersetOf(other) {
      return other.diff(this).isEmpty();
    }
    subsetOf(other) {
      return this.diff(other).isEmpty();
    }
    shr64(shift) {
      if (shift >= 64)
        return _SquareSet.empty();
      if (shift >= 32)
        return new _SquareSet(this.hi >>> shift - 32, 0);
      if (shift > 0)
        return new _SquareSet(this.lo >>> shift ^ this.hi << 32 - shift, this.hi >>> shift);
      return this;
    }
    shl64(shift) {
      if (shift >= 64)
        return _SquareSet.empty();
      if (shift >= 32)
        return new _SquareSet(0, this.lo << shift - 32);
      if (shift > 0)
        return new _SquareSet(this.lo << shift, this.hi << shift ^ this.lo >>> 32 - shift);
      return this;
    }
    bswap64() {
      return new _SquareSet(bswap32(this.hi), bswap32(this.lo));
    }
    rbit64() {
      return new _SquareSet(rbit32(this.hi), rbit32(this.lo));
    }
    minus64(other) {
      const lo = this.lo - other.lo;
      const c = (lo & other.lo & 1) + (other.lo >>> 1) + (lo >>> 1) >>> 31;
      return new _SquareSet(lo, this.hi - (other.hi + c));
    }
    equals(other) {
      return this.lo === other.lo && this.hi === other.hi;
    }
    size() {
      return popcnt32(this.lo) + popcnt32(this.hi);
    }
    isEmpty() {
      return this.lo === 0 && this.hi === 0;
    }
    nonEmpty() {
      return this.lo !== 0 || this.hi !== 0;
    }
    has(square) {
      return (square >= 32 ? this.hi & 1 << square - 32 : this.lo & 1 << square) !== 0;
    }
    set(square, on) {
      return on ? this.with(square) : this.without(square);
    }
    with(square) {
      return square >= 32 ? new _SquareSet(this.lo, this.hi | 1 << square - 32) : new _SquareSet(this.lo | 1 << square, this.hi);
    }
    without(square) {
      return square >= 32 ? new _SquareSet(this.lo, this.hi & ~(1 << square - 32)) : new _SquareSet(this.lo & ~(1 << square), this.hi);
    }
    toggle(square) {
      return square >= 32 ? new _SquareSet(this.lo, this.hi ^ 1 << square - 32) : new _SquareSet(this.lo ^ 1 << square, this.hi);
    }
    last() {
      if (this.hi !== 0)
        return 63 - Math.clz32(this.hi);
      if (this.lo !== 0)
        return 31 - Math.clz32(this.lo);
      return;
    }
    first() {
      if (this.lo !== 0)
        return 31 - Math.clz32(this.lo & -this.lo);
      if (this.hi !== 0)
        return 63 - Math.clz32(this.hi & -this.hi);
      return;
    }
    withoutFirst() {
      if (this.lo !== 0)
        return new _SquareSet(this.lo & this.lo - 1, this.hi);
      return new _SquareSet(0, this.hi & this.hi - 1);
    }
    moreThanOne() {
      return this.hi !== 0 && this.lo !== 0 || (this.lo & this.lo - 1) !== 0 || (this.hi & this.hi - 1) !== 0;
    }
    singleSquare() {
      return this.moreThanOne() ? void 0 : this.last();
    }
    *[Symbol.iterator]() {
      let lo = this.lo;
      let hi = this.hi;
      while (lo !== 0) {
        const idx = 31 - Math.clz32(lo & -lo);
        lo ^= 1 << idx;
        yield idx;
      }
      while (hi !== 0) {
        const idx = 31 - Math.clz32(hi & -hi);
        hi ^= 1 << idx;
        yield 32 + idx;
      }
    }
    *reversed() {
      let lo = this.lo;
      let hi = this.hi;
      while (hi !== 0) {
        const idx = 31 - Math.clz32(hi);
        hi ^= 1 << idx;
        yield 32 + idx;
      }
      while (lo !== 0) {
        const idx = 31 - Math.clz32(lo);
        lo ^= 1 << idx;
        yield idx;
      }
    }
  };

  // node_modules/chessops/dist/attacks.js
  var computeRange = (square, deltas) => {
    let range = SquareSet.empty();
    for (const delta of deltas) {
      const sq = square + delta;
      if (0 <= sq && sq < 64 && Math.abs(squareFile(square) - squareFile(sq)) <= 2) {
        range = range.with(sq);
      }
    }
    return range;
  };
  var tabulate = (f) => {
    const table = [];
    for (let square = 0; square < 64; square++)
      table[square] = f(square);
    return table;
  };
  var KING_ATTACKS = tabulate((sq) => computeRange(sq, [-9, -8, -7, -1, 1, 7, 8, 9]));
  var KNIGHT_ATTACKS = tabulate((sq) => computeRange(sq, [-17, -15, -10, -6, 6, 10, 15, 17]));
  var PAWN_ATTACKS = {
    white: tabulate((sq) => computeRange(sq, [7, 9])),
    black: tabulate((sq) => computeRange(sq, [-7, -9]))
  };
  var kingAttacks = (square) => KING_ATTACKS[square];
  var knightAttacks = (square) => KNIGHT_ATTACKS[square];
  var pawnAttacks = (color, square) => PAWN_ATTACKS[color][square];
  var FILE_RANGE = tabulate((sq) => SquareSet.fromFile(squareFile(sq)).without(sq));
  var RANK_RANGE = tabulate((sq) => SquareSet.fromRank(squareRank(sq)).without(sq));
  var DIAG_RANGE = tabulate((sq) => {
    const diag = new SquareSet(134480385, 2151686160);
    const shift = 8 * (squareRank(sq) - squareFile(sq));
    return (shift >= 0 ? diag.shl64(shift) : diag.shr64(-shift)).without(sq);
  });
  var ANTI_DIAG_RANGE = tabulate((sq) => {
    const diag = new SquareSet(270549120, 16909320);
    const shift = 8 * (squareRank(sq) + squareFile(sq) - 7);
    return (shift >= 0 ? diag.shl64(shift) : diag.shr64(-shift)).without(sq);
  });
  var hyperbola = (sq, range, occupied) => {
    const o = range.intersect(occupied);
    const fwd = o.minus64(SquareSet.fromSquare(sq));
    const rev = o.bswap64().minus64(SquareSet.fromSquare(56 ^ sq));
    return fwd.xor(rev.bswap64()).intersect(range);
  };
  var rankAttacks = (sq, occupied) => {
    const range = RANK_RANGE[sq];
    const o = range.intersect(occupied);
    const fwd = o.minus64(SquareSet.fromSquare(sq));
    const rev = o.rbit64().minus64(SquareSet.fromSquare(63 - sq));
    return fwd.xor(rev.rbit64()).intersect(range);
  };
  var bishopAttacks = (square, occupied) => {
    return hyperbola(square, DIAG_RANGE[square], occupied).xor(hyperbola(square, ANTI_DIAG_RANGE[square], occupied));
  };
  var rookAttacks = (square, occupied) => hyperbola(square, FILE_RANGE[square], occupied).xor(rankAttacks(square, occupied));
  var queenAttacks = (square, occupied) => bishopAttacks(square, occupied).xor(rookAttacks(square, occupied));
  var attacks = (piece, square, occupied) => {
    switch (piece.role) {
      case "pawn":
        return pawnAttacks(piece.color, square);
      case "knight":
        return knightAttacks(square);
      case "bishop":
        return bishopAttacks(square, occupied);
      case "rook":
        return rookAttacks(square, occupied);
      case "queen":
        return queenAttacks(square, occupied);
      case "king":
        return kingAttacks(square);
    }
  };
  var ray = (a, b) => {
    const other = SquareSet.fromSquare(b);
    if (RANK_RANGE[a].intersects(other))
      return RANK_RANGE[a].with(a);
    if (ANTI_DIAG_RANGE[a].intersects(other))
      return ANTI_DIAG_RANGE[a].with(a);
    if (DIAG_RANGE[a].intersects(other))
      return DIAG_RANGE[a].with(a);
    if (FILE_RANGE[a].intersects(other))
      return FILE_RANGE[a].with(a);
    return SquareSet.empty();
  };
  var between = (a, b) => ray(a, b).intersect(SquareSet.full().shl64(a).xor(SquareSet.full().shl64(b))).withoutFirst();

  // node_modules/chessops/dist/board.js
  var Board = class _Board {
    constructor() {
    }
    static default() {
      const board = new _Board();
      board.reset();
      return board;
    }
    /**
     * Resets all pieces to the default starting position for standard chess.
     */
    reset() {
      this.occupied = new SquareSet(65535, 4294901760);
      this.promoted = SquareSet.empty();
      this.white = new SquareSet(65535, 0);
      this.black = new SquareSet(0, 4294901760);
      this.pawn = new SquareSet(65280, 16711680);
      this.knight = new SquareSet(66, 1107296256);
      this.bishop = new SquareSet(36, 603979776);
      this.rook = new SquareSet(129, 2164260864);
      this.queen = new SquareSet(8, 134217728);
      this.king = new SquareSet(16, 268435456);
    }
    static empty() {
      const board = new _Board();
      board.clear();
      return board;
    }
    clear() {
      this.occupied = SquareSet.empty();
      this.promoted = SquareSet.empty();
      for (const color of COLORS)
        this[color] = SquareSet.empty();
      for (const role of ROLES)
        this[role] = SquareSet.empty();
    }
    clone() {
      const board = new _Board();
      board.occupied = this.occupied;
      board.promoted = this.promoted;
      for (const color of COLORS)
        board[color] = this[color];
      for (const role of ROLES)
        board[role] = this[role];
      return board;
    }
    getColor(square) {
      if (this.white.has(square))
        return "white";
      if (this.black.has(square))
        return "black";
      return;
    }
    getRole(square) {
      for (const role of ROLES) {
        if (this[role].has(square))
          return role;
      }
      return;
    }
    get(square) {
      const color = this.getColor(square);
      if (!color)
        return;
      const role = this.getRole(square);
      const promoted = this.promoted.has(square);
      return { color, role, promoted };
    }
    /**
     * Removes and returns the piece from the given `square`, if any.
     */
    take(square) {
      const piece = this.get(square);
      if (piece) {
        this.occupied = this.occupied.without(square);
        this[piece.color] = this[piece.color].without(square);
        this[piece.role] = this[piece.role].without(square);
        if (piece.promoted)
          this.promoted = this.promoted.without(square);
      }
      return piece;
    }
    /**
     * Put `piece` onto `square`, potentially replacing an existing piece.
     * Returns the existing piece, if any.
     */
    set(square, piece) {
      const old = this.take(square);
      this.occupied = this.occupied.with(square);
      this[piece.color] = this[piece.color].with(square);
      this[piece.role] = this[piece.role].with(square);
      if (piece.promoted)
        this.promoted = this.promoted.with(square);
      return old;
    }
    has(square) {
      return this.occupied.has(square);
    }
    *[Symbol.iterator]() {
      for (const square of this.occupied) {
        yield [square, this.get(square)];
      }
    }
    pieces(color, role) {
      return this[color].intersect(this[role]);
    }
    rooksAndQueens() {
      return this.rook.union(this.queen);
    }
    bishopsAndQueens() {
      return this.bishop.union(this.queen);
    }
    steppers() {
      return this.knight.union(this.pawn).union(this.king);
    }
    sliders() {
      return this.bishop.union(this.rook).union(this.queen);
    }
    /**
     * Finds the unique king of the given `color`, if any.
     */
    kingOf(color) {
      return this.pieces(color, "king").singleSquare();
    }
  };

  // node_modules/chessops/dist/setup.js
  var MaterialSide = class _MaterialSide {
    constructor() {
    }
    static empty() {
      const m = new _MaterialSide();
      for (const role of ROLES)
        m[role] = 0;
      return m;
    }
    static fromBoard(board, color) {
      const m = new _MaterialSide();
      for (const role of ROLES)
        m[role] = board.pieces(color, role).size();
      return m;
    }
    clone() {
      const m = new _MaterialSide();
      for (const role of ROLES)
        m[role] = this[role];
      return m;
    }
    equals(other) {
      return ROLES.every((role) => this[role] === other[role]);
    }
    add(other) {
      const m = new _MaterialSide();
      for (const role of ROLES)
        m[role] = this[role] + other[role];
      return m;
    }
    subtract(other) {
      const m = new _MaterialSide();
      for (const role of ROLES)
        m[role] = this[role] - other[role];
      return m;
    }
    nonEmpty() {
      return ROLES.some((role) => this[role] > 0);
    }
    isEmpty() {
      return !this.nonEmpty();
    }
    hasPawns() {
      return this.pawn > 0;
    }
    hasNonPawns() {
      return this.knight > 0 || this.bishop > 0 || this.rook > 0 || this.queen > 0 || this.king > 0;
    }
    size() {
      return this.pawn + this.knight + this.bishop + this.rook + this.queen + this.king;
    }
  };
  var Material = class _Material {
    constructor(white, black) {
      this.white = white;
      this.black = black;
    }
    static empty() {
      return new _Material(MaterialSide.empty(), MaterialSide.empty());
    }
    static fromBoard(board) {
      return new _Material(MaterialSide.fromBoard(board, "white"), MaterialSide.fromBoard(board, "black"));
    }
    clone() {
      return new _Material(this.white.clone(), this.black.clone());
    }
    equals(other) {
      return this.white.equals(other.white) && this.black.equals(other.black);
    }
    add(other) {
      return new _Material(this.white.add(other.white), this.black.add(other.black));
    }
    subtract(other) {
      return new _Material(this.white.subtract(other.white), this.black.subtract(other.black));
    }
    count(role) {
      return this.white[role] + this.black[role];
    }
    size() {
      return this.white.size() + this.black.size();
    }
    isEmpty() {
      return this.white.isEmpty() && this.black.isEmpty();
    }
    nonEmpty() {
      return !this.isEmpty();
    }
    hasPawns() {
      return this.white.hasPawns() || this.black.hasPawns();
    }
    hasNonPawns() {
      return this.white.hasNonPawns() || this.black.hasNonPawns();
    }
  };
  var RemainingChecks = class _RemainingChecks {
    constructor(white, black) {
      this.white = white;
      this.black = black;
    }
    static default() {
      return new _RemainingChecks(3, 3);
    }
    clone() {
      return new _RemainingChecks(this.white, this.black);
    }
    equals(other) {
      return this.white === other.white && this.black === other.black;
    }
  };

  // node_modules/@badrap/result/dist/mjs/index.mjs
  var _Result = class {
    unwrap(ok, err) {
      const r = this._chain((value) => Result.ok(ok ? ok(value) : value), (error) => err ? Result.ok(err(error)) : Result.err(error));
      if (r.isErr) {
        throw r.error;
      }
      return r.value;
    }
    map(ok, err) {
      return this._chain((value) => Result.ok(ok(value)), (error) => Result.err(err ? err(error) : error));
    }
    chain(ok, err) {
      return this._chain(ok, err !== null && err !== void 0 ? err : ((error) => Result.err(error)));
    }
  };
  var _Ok = class extends _Result {
    constructor(value) {
      super();
      this.value = value;
      this.isOk = true;
      this.isErr = false;
    }
    _chain(ok, _err) {
      return ok(this.value);
    }
  };
  var _Err = class extends _Result {
    constructor(error) {
      super();
      this.error = error;
      this.isOk = false;
      this.isErr = true;
    }
    _chain(_ok, err) {
      return err(this.error);
    }
  };
  var Result;
  (function(Result2) {
    function ok(value) {
      return new _Ok(value);
    }
    Result2.ok = ok;
    function err(error) {
      return new _Err(error || new Error());
    }
    Result2.err = err;
    function all(obj) {
      if (Array.isArray(obj)) {
        const res2 = [];
        for (let i = 0; i < obj.length; i++) {
          const item = obj[i];
          if (item.isErr) {
            return item;
          }
          res2.push(item.value);
        }
        return Result2.ok(res2);
      }
      const res = {};
      const keys = Object.keys(obj);
      for (let i = 0; i < keys.length; i++) {
        const item = obj[keys[i]];
        if (item.isErr) {
          return item;
        }
        res[keys[i]] = item.value;
      }
      return Result2.ok(res);
    }
    Result2.all = all;
  })(Result || (Result = {}));

  // node_modules/chessops/dist/chess.js
  var IllegalSetup;
  (function(IllegalSetup2) {
    IllegalSetup2["Empty"] = "ERR_EMPTY";
    IllegalSetup2["OppositeCheck"] = "ERR_OPPOSITE_CHECK";
    IllegalSetup2["PawnsOnBackrank"] = "ERR_PAWNS_ON_BACKRANK";
    IllegalSetup2["Kings"] = "ERR_KINGS";
    IllegalSetup2["Variant"] = "ERR_VARIANT";
  })(IllegalSetup || (IllegalSetup = {}));
  var PositionError = class extends Error {
  };
  var attacksTo = (square, attacker, board, occupied) => board[attacker].intersect(rookAttacks(square, occupied).intersect(board.rooksAndQueens()).union(bishopAttacks(square, occupied).intersect(board.bishopsAndQueens())).union(knightAttacks(square).intersect(board.knight)).union(kingAttacks(square).intersect(board.king)).union(pawnAttacks(opposite2(attacker), square).intersect(board.pawn)));
  var Castles = class _Castles {
    constructor() {
    }
    static default() {
      const castles = new _Castles();
      castles.castlingRights = SquareSet.corners();
      castles.rook = {
        white: { a: 0, h: 7 },
        black: { a: 56, h: 63 }
      };
      castles.path = {
        white: { a: new SquareSet(14, 0), h: new SquareSet(96, 0) },
        black: { a: new SquareSet(0, 234881024), h: new SquareSet(0, 1610612736) }
      };
      return castles;
    }
    static empty() {
      const castles = new _Castles();
      castles.castlingRights = SquareSet.empty();
      castles.rook = {
        white: { a: void 0, h: void 0 },
        black: { a: void 0, h: void 0 }
      };
      castles.path = {
        white: { a: SquareSet.empty(), h: SquareSet.empty() },
        black: { a: SquareSet.empty(), h: SquareSet.empty() }
      };
      return castles;
    }
    clone() {
      const castles = new _Castles();
      castles.castlingRights = this.castlingRights;
      castles.rook = {
        white: { a: this.rook.white.a, h: this.rook.white.h },
        black: { a: this.rook.black.a, h: this.rook.black.h }
      };
      castles.path = {
        white: { a: this.path.white.a, h: this.path.white.h },
        black: { a: this.path.black.a, h: this.path.black.h }
      };
      return castles;
    }
    add(color, side, king2, rook2) {
      const kingTo = kingCastlesTo(color, side);
      const rookTo = rookCastlesTo(color, side);
      this.castlingRights = this.castlingRights.with(rook2);
      this.rook[color][side] = rook2;
      this.path[color][side] = between(rook2, rookTo).with(rookTo).union(between(king2, kingTo).with(kingTo)).without(king2).without(rook2);
    }
    static fromSetup(setup) {
      const castles = _Castles.empty();
      const rooks = setup.castlingRights.intersect(setup.board.rook);
      for (const color of COLORS) {
        const backrank = SquareSet.backrank(color);
        const king2 = setup.board.kingOf(color);
        if (!defined(king2) || !backrank.has(king2))
          continue;
        const side = rooks.intersect(setup.board[color]).intersect(backrank);
        const aSide = side.first();
        if (defined(aSide) && aSide < king2)
          castles.add(color, "a", king2, aSide);
        const hSide = side.last();
        if (defined(hSide) && king2 < hSide)
          castles.add(color, "h", king2, hSide);
      }
      return castles;
    }
    discardRook(square) {
      if (this.castlingRights.has(square)) {
        this.castlingRights = this.castlingRights.without(square);
        for (const color of COLORS) {
          for (const side of CASTLING_SIDES) {
            if (this.rook[color][side] === square)
              this.rook[color][side] = void 0;
          }
        }
      }
    }
    discardColor(color) {
      this.castlingRights = this.castlingRights.diff(SquareSet.backrank(color));
      this.rook[color].a = void 0;
      this.rook[color].h = void 0;
    }
  };
  var Position = class {
    constructor(rules) {
      this.rules = rules;
    }
    reset() {
      this.board = Board.default();
      this.pockets = void 0;
      this.turn = "white";
      this.castles = Castles.default();
      this.epSquare = void 0;
      this.remainingChecks = void 0;
      this.halfmoves = 0;
      this.fullmoves = 1;
    }
    setupUnchecked(setup) {
      this.board = setup.board.clone();
      this.board.promoted = SquareSet.empty();
      this.pockets = void 0;
      this.turn = setup.turn;
      this.castles = Castles.fromSetup(setup);
      this.epSquare = validEpSquare(this, setup.epSquare);
      this.remainingChecks = void 0;
      this.halfmoves = setup.halfmoves;
      this.fullmoves = setup.fullmoves;
    }
    // When subclassing overwrite at least:
    //
    // - static default()
    // - static fromSetup()
    // - static clone()
    //
    // - dests()
    // - isVariantEnd()
    // - variantOutcome()
    // - hasInsufficientMaterial()
    // - isStandardMaterial()
    kingAttackers(square, attacker, occupied) {
      return attacksTo(square, attacker, this.board, occupied);
    }
    playCaptureAt(square, captured) {
      this.halfmoves = 0;
      if (captured.role === "rook")
        this.castles.discardRook(square);
      if (this.pockets)
        this.pockets[opposite2(captured.color)][captured.promoted ? "pawn" : captured.role]++;
    }
    ctx() {
      const variantEnd = this.isVariantEnd();
      const king2 = this.board.kingOf(this.turn);
      if (!defined(king2)) {
        return { king: king2, blockers: SquareSet.empty(), checkers: SquareSet.empty(), variantEnd, mustCapture: false };
      }
      const snipers = rookAttacks(king2, SquareSet.empty()).intersect(this.board.rooksAndQueens()).union(bishopAttacks(king2, SquareSet.empty()).intersect(this.board.bishopsAndQueens())).intersect(this.board[opposite2(this.turn)]);
      let blockers = SquareSet.empty();
      for (const sniper of snipers) {
        const b = between(king2, sniper).intersect(this.board.occupied);
        if (!b.moreThanOne())
          blockers = blockers.union(b);
      }
      const checkers = this.kingAttackers(king2, opposite2(this.turn), this.board.occupied);
      return {
        king: king2,
        blockers,
        checkers,
        variantEnd,
        mustCapture: false
      };
    }
    clone() {
      var _a, _b;
      const pos = new this.constructor();
      pos.board = this.board.clone();
      pos.pockets = (_a = this.pockets) === null || _a === void 0 ? void 0 : _a.clone();
      pos.turn = this.turn;
      pos.castles = this.castles.clone();
      pos.epSquare = this.epSquare;
      pos.remainingChecks = (_b = this.remainingChecks) === null || _b === void 0 ? void 0 : _b.clone();
      pos.halfmoves = this.halfmoves;
      pos.fullmoves = this.fullmoves;
      return pos;
    }
    validate() {
      if (this.board.occupied.isEmpty())
        return Result.err(new PositionError(IllegalSetup.Empty));
      if (this.board.king.size() !== 2)
        return Result.err(new PositionError(IllegalSetup.Kings));
      if (!defined(this.board.kingOf(this.turn)))
        return Result.err(new PositionError(IllegalSetup.Kings));
      const otherKing = this.board.kingOf(opposite2(this.turn));
      if (!defined(otherKing))
        return Result.err(new PositionError(IllegalSetup.Kings));
      if (this.kingAttackers(otherKing, this.turn, this.board.occupied).nonEmpty()) {
        return Result.err(new PositionError(IllegalSetup.OppositeCheck));
      }
      if (SquareSet.backranks().intersects(this.board.pawn)) {
        return Result.err(new PositionError(IllegalSetup.PawnsOnBackrank));
      }
      return Result.ok(void 0);
    }
    dropDests(_ctx) {
      return SquareSet.empty();
    }
    dests(square, ctx) {
      ctx = ctx || this.ctx();
      if (ctx.variantEnd)
        return SquareSet.empty();
      const piece = this.board.get(square);
      if (!piece || piece.color !== this.turn)
        return SquareSet.empty();
      let pseudo, legal;
      if (piece.role === "pawn") {
        pseudo = pawnAttacks(this.turn, square).intersect(this.board[opposite2(this.turn)]);
        const delta = this.turn === "white" ? 8 : -8;
        const step2 = square + delta;
        if (0 <= step2 && step2 < 64 && !this.board.occupied.has(step2)) {
          pseudo = pseudo.with(step2);
          const canDoubleStep = this.turn === "white" ? square < 16 : square >= 64 - 16;
          const doubleStep = step2 + delta;
          if (canDoubleStep && !this.board.occupied.has(doubleStep)) {
            pseudo = pseudo.with(doubleStep);
          }
        }
        if (defined(this.epSquare) && canCaptureEp(this, square, ctx)) {
          legal = SquareSet.fromSquare(this.epSquare);
        }
      } else if (piece.role === "bishop")
        pseudo = bishopAttacks(square, this.board.occupied);
      else if (piece.role === "knight")
        pseudo = knightAttacks(square);
      else if (piece.role === "rook")
        pseudo = rookAttacks(square, this.board.occupied);
      else if (piece.role === "queen")
        pseudo = queenAttacks(square, this.board.occupied);
      else
        pseudo = kingAttacks(square);
      pseudo = pseudo.diff(this.board[this.turn]);
      if (defined(ctx.king)) {
        if (piece.role === "king") {
          const occ = this.board.occupied.without(square);
          for (const to of pseudo) {
            if (this.kingAttackers(to, opposite2(this.turn), occ).nonEmpty())
              pseudo = pseudo.without(to);
          }
          return pseudo.union(castlingDest(this, "a", ctx)).union(castlingDest(this, "h", ctx));
        }
        if (ctx.checkers.nonEmpty()) {
          const checker = ctx.checkers.singleSquare();
          if (!defined(checker))
            return SquareSet.empty();
          pseudo = pseudo.intersect(between(checker, ctx.king).with(checker));
        }
        if (ctx.blockers.has(square))
          pseudo = pseudo.intersect(ray(square, ctx.king));
      }
      if (legal)
        pseudo = pseudo.union(legal);
      return pseudo;
    }
    isVariantEnd() {
      return false;
    }
    variantOutcome(_ctx) {
      return;
    }
    hasInsufficientMaterial(color) {
      if (this.board[color].intersect(this.board.pawn.union(this.board.rooksAndQueens())).nonEmpty())
        return false;
      if (this.board[color].intersects(this.board.knight)) {
        return this.board[color].size() <= 2 && this.board[opposite2(color)].diff(this.board.king).diff(this.board.queen).isEmpty();
      }
      if (this.board[color].intersects(this.board.bishop)) {
        const sameColor2 = !this.board.bishop.intersects(SquareSet.darkSquares()) || !this.board.bishop.intersects(SquareSet.lightSquares());
        return sameColor2 && this.board.pawn.isEmpty() && this.board.knight.isEmpty();
      }
      return true;
    }
    // The following should be identical in all subclasses
    toSetup() {
      var _a, _b;
      return {
        board: this.board.clone(),
        pockets: (_a = this.pockets) === null || _a === void 0 ? void 0 : _a.clone(),
        turn: this.turn,
        castlingRights: this.castles.castlingRights,
        epSquare: legalEpSquare(this),
        remainingChecks: (_b = this.remainingChecks) === null || _b === void 0 ? void 0 : _b.clone(),
        halfmoves: Math.min(this.halfmoves, 150),
        fullmoves: Math.min(Math.max(this.fullmoves, 1), 9999)
      };
    }
    isInsufficientMaterial() {
      return COLORS.every((color) => this.hasInsufficientMaterial(color));
    }
    hasDests(ctx) {
      ctx = ctx || this.ctx();
      for (const square of this.board[this.turn]) {
        if (this.dests(square, ctx).nonEmpty())
          return true;
      }
      return this.dropDests(ctx).nonEmpty();
    }
    isLegal(move3, ctx) {
      if (isDrop(move3)) {
        if (!this.pockets || this.pockets[this.turn][move3.role] <= 0)
          return false;
        if (move3.role === "pawn" && SquareSet.backranks().has(move3.to))
          return false;
        return this.dropDests(ctx).has(move3.to);
      } else {
        if (move3.promotion === "pawn")
          return false;
        if (move3.promotion === "king" && this.rules !== "antichess")
          return false;
        if (!!move3.promotion !== (this.board.pawn.has(move3.from) && SquareSet.backranks().has(move3.to)))
          return false;
        const dests = this.dests(move3.from, ctx);
        return dests.has(move3.to) || dests.has(normalizeMove(this, move3).to);
      }
    }
    isCheck() {
      const king2 = this.board.kingOf(this.turn);
      return defined(king2) && this.kingAttackers(king2, opposite2(this.turn), this.board.occupied).nonEmpty();
    }
    isEnd(ctx) {
      if (ctx ? ctx.variantEnd : this.isVariantEnd())
        return true;
      return this.isInsufficientMaterial() || !this.hasDests(ctx);
    }
    isCheckmate(ctx) {
      ctx = ctx || this.ctx();
      return !ctx.variantEnd && ctx.checkers.nonEmpty() && !this.hasDests(ctx);
    }
    isStalemate(ctx) {
      ctx = ctx || this.ctx();
      return !ctx.variantEnd && ctx.checkers.isEmpty() && !this.hasDests(ctx);
    }
    outcome(ctx) {
      const variantOutcome = this.variantOutcome(ctx);
      if (variantOutcome)
        return variantOutcome;
      ctx = ctx || this.ctx();
      if (this.isCheckmate(ctx))
        return { winner: opposite2(this.turn) };
      else if (this.isInsufficientMaterial() || this.isStalemate(ctx))
        return { winner: void 0 };
      else
        return;
    }
    allDests(ctx) {
      ctx = ctx || this.ctx();
      const d = /* @__PURE__ */ new Map();
      if (ctx.variantEnd)
        return d;
      for (const square of this.board[this.turn]) {
        d.set(square, this.dests(square, ctx));
      }
      return d;
    }
    play(move3) {
      const turn = this.turn;
      const epSquare = this.epSquare;
      const castling = castlingSide(this, move3);
      this.epSquare = void 0;
      this.halfmoves += 1;
      if (turn === "black")
        this.fullmoves += 1;
      this.turn = opposite2(turn);
      if (isDrop(move3)) {
        this.board.set(move3.to, { role: move3.role, color: turn });
        if (this.pockets)
          this.pockets[turn][move3.role]--;
        if (move3.role === "pawn")
          this.halfmoves = 0;
      } else {
        const piece = this.board.take(move3.from);
        if (!piece)
          return;
        let epCapture;
        if (piece.role === "pawn") {
          this.halfmoves = 0;
          if (move3.to === epSquare) {
            epCapture = this.board.take(move3.to + (turn === "white" ? -8 : 8));
          }
          const delta = move3.from - move3.to;
          if (Math.abs(delta) === 16 && 8 <= move3.from && move3.from <= 55) {
            this.epSquare = move3.from + move3.to >> 1;
          }
          if (move3.promotion) {
            piece.role = move3.promotion;
            piece.promoted = !!this.pockets;
          }
        } else if (piece.role === "rook") {
          this.castles.discardRook(move3.from);
        } else if (piece.role === "king") {
          if (castling) {
            const rookFrom = this.castles.rook[turn][castling];
            if (defined(rookFrom)) {
              const rook2 = this.board.take(rookFrom);
              this.board.set(kingCastlesTo(turn, castling), piece);
              if (rook2)
                this.board.set(rookCastlesTo(turn, castling), rook2);
            }
          }
          this.castles.discardColor(turn);
        }
        if (!castling) {
          const capture = this.board.set(move3.to, piece) || epCapture;
          if (capture)
            this.playCaptureAt(move3.to, capture);
        }
      }
      if (this.remainingChecks) {
        if (this.isCheck())
          this.remainingChecks[turn] = Math.max(this.remainingChecks[turn] - 1, 0);
      }
    }
  };
  var Chess = class extends Position {
    constructor() {
      super("chess");
    }
    static default() {
      const pos = new this();
      pos.reset();
      return pos;
    }
    static fromSetup(setup) {
      const pos = new this();
      pos.setupUnchecked(setup);
      return pos.validate().map((_) => pos);
    }
    clone() {
      return super.clone();
    }
  };
  var validEpSquare = (pos, square) => {
    if (!defined(square))
      return;
    const epRank = pos.turn === "white" ? 5 : 2;
    const forward = pos.turn === "white" ? 8 : -8;
    if (squareRank(square) !== epRank)
      return;
    if (pos.board.occupied.has(square) || pos.board.occupied.has(square + forward))
      return;
    const pawn2 = square - forward;
    if (!pos.board.pawn.has(pawn2) || !pos.board[opposite2(pos.turn)].has(pawn2))
      return;
    return square;
  };
  var legalEpSquare = (pos) => {
    if (!defined(pos.epSquare))
      return;
    const ctx = pos.ctx();
    const ourPawns = pos.board.pieces(pos.turn, "pawn");
    const candidates = ourPawns.intersect(pawnAttacks(opposite2(pos.turn), pos.epSquare));
    for (const candidate of candidates) {
      if (pos.dests(candidate, ctx).has(pos.epSquare))
        return pos.epSquare;
    }
    return;
  };
  var canCaptureEp = (pos, pawnFrom, ctx) => {
    if (!defined(pos.epSquare))
      return false;
    if (!pawnAttacks(pos.turn, pawnFrom).has(pos.epSquare))
      return false;
    if (!defined(ctx.king))
      return true;
    const delta = pos.turn === "white" ? 8 : -8;
    const captured = pos.epSquare - delta;
    return pos.kingAttackers(ctx.king, opposite2(pos.turn), pos.board.occupied.toggle(pawnFrom).toggle(captured).with(pos.epSquare)).without(captured).isEmpty();
  };
  var castlingDest = (pos, side, ctx) => {
    if (!defined(ctx.king) || ctx.checkers.nonEmpty())
      return SquareSet.empty();
    const rook2 = pos.castles.rook[pos.turn][side];
    if (!defined(rook2))
      return SquareSet.empty();
    if (pos.castles.path[pos.turn][side].intersects(pos.board.occupied))
      return SquareSet.empty();
    const kingTo = kingCastlesTo(pos.turn, side);
    const kingPath = between(ctx.king, kingTo);
    const occ = pos.board.occupied.without(ctx.king);
    for (const sq of kingPath) {
      if (pos.kingAttackers(sq, opposite2(pos.turn), occ).nonEmpty())
        return SquareSet.empty();
    }
    const rookTo = rookCastlesTo(pos.turn, side);
    const after = pos.board.occupied.toggle(ctx.king).toggle(rook2).toggle(rookTo);
    if (pos.kingAttackers(kingTo, opposite2(pos.turn), after).nonEmpty())
      return SquareSet.empty();
    return SquareSet.fromSquare(rook2);
  };
  var pseudoDests = (pos, square, ctx) => {
    if (ctx.variantEnd)
      return SquareSet.empty();
    const piece = pos.board.get(square);
    if (!piece || piece.color !== pos.turn)
      return SquareSet.empty();
    let pseudo = attacks(piece, square, pos.board.occupied);
    if (piece.role === "pawn") {
      let captureTargets = pos.board[opposite2(pos.turn)];
      if (defined(pos.epSquare))
        captureTargets = captureTargets.with(pos.epSquare);
      pseudo = pseudo.intersect(captureTargets);
      const delta = pos.turn === "white" ? 8 : -8;
      const step2 = square + delta;
      if (0 <= step2 && step2 < 64 && !pos.board.occupied.has(step2)) {
        pseudo = pseudo.with(step2);
        const canDoubleStep = pos.turn === "white" ? square < 16 : square >= 64 - 16;
        const doubleStep = step2 + delta;
        if (canDoubleStep && !pos.board.occupied.has(doubleStep)) {
          pseudo = pseudo.with(doubleStep);
        }
      }
      return pseudo;
    } else {
      pseudo = pseudo.diff(pos.board[pos.turn]);
    }
    if (square === ctx.king)
      return pseudo.union(castlingDest(pos, "a", ctx)).union(castlingDest(pos, "h", ctx));
    else
      return pseudo;
  };
  var castlingSide = (pos, move3) => {
    if (isDrop(move3))
      return;
    const delta = move3.to - move3.from;
    if (Math.abs(delta) !== 2 && !pos.board[pos.turn].has(move3.to))
      return;
    if (!pos.board.king.has(move3.from))
      return;
    return delta > 0 ? "h" : "a";
  };
  var normalizeMove = (pos, move3) => {
    const side = castlingSide(pos, move3);
    if (!side)
      return move3;
    const rookFrom = pos.castles.rook[pos.turn][side];
    return {
      from: move3.from,
      to: defined(rookFrom) ? rookFrom : move3.to
    };
  };

  // node_modules/chessops/dist/compat.js
  var scalachessCharPair = (move3) => isDrop(move3) ? String.fromCharCode(35 + move3.to, 35 + 64 + 8 * 5 + ["queen", "rook", "bishop", "knight", "pawn"].indexOf(move3.role)) : String.fromCharCode(35 + move3.from, move3.promotion ? 35 + 64 + 8 * ["queen", "rook", "bishop", "knight", "king"].indexOf(move3.promotion) + squareFile(move3.to) : 35 + move3.to);

  // node_modules/chessops/dist/fen.js
  var INITIAL_BOARD_FEN = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR";
  var INITIAL_EPD = INITIAL_BOARD_FEN + " w KQkq -";
  var INITIAL_FEN = INITIAL_EPD + " 0 1";
  var EMPTY_BOARD_FEN = "8/8/8/8/8/8/8/8";
  var EMPTY_EPD = EMPTY_BOARD_FEN + " w - -";
  var EMPTY_FEN = EMPTY_EPD + " 0 1";
  var InvalidFen;
  (function(InvalidFen2) {
    InvalidFen2["Fen"] = "ERR_FEN";
    InvalidFen2["Board"] = "ERR_BOARD";
    InvalidFen2["Pockets"] = "ERR_POCKETS";
    InvalidFen2["Turn"] = "ERR_TURN";
    InvalidFen2["Castling"] = "ERR_CASTLING";
    InvalidFen2["EpSquare"] = "ERR_EP_SQUARE";
    InvalidFen2["RemainingChecks"] = "ERR_REMAINING_CHECKS";
    InvalidFen2["Halfmoves"] = "ERR_HALFMOVES";
    InvalidFen2["Fullmoves"] = "ERR_FULLMOVES";
  })(InvalidFen || (InvalidFen = {}));
  var FenError = class extends Error {
  };
  var nthIndexOf = (haystack, needle, n) => {
    let index = haystack.indexOf(needle);
    while (n-- > 0) {
      if (index === -1)
        break;
      index = haystack.indexOf(needle, index + needle.length);
    }
    return index;
  };
  var parseSmallUint = (str) => /^\d{1,4}$/.test(str) ? parseInt(str, 10) : void 0;
  var charToPiece = (ch) => {
    const role = charToRole(ch);
    return role && { role, color: ch.toLowerCase() === ch ? "black" : "white" };
  };
  var parseBoardFen = (boardPart) => {
    const board = Board.empty();
    let rank = 7;
    let file = 0;
    for (let i = 0; i < boardPart.length; i++) {
      const c = boardPart[i];
      if (c === "/" && file === 8) {
        file = 0;
        rank--;
      } else {
        const step2 = parseInt(c, 10);
        if (step2 > 0)
          file += step2;
        else {
          if (file >= 8 || rank < 0)
            return Result.err(new FenError(InvalidFen.Board));
          const square = file + rank * 8;
          const piece = charToPiece(c);
          if (!piece)
            return Result.err(new FenError(InvalidFen.Board));
          if (boardPart[i + 1] === "~") {
            piece.promoted = true;
            i++;
          }
          board.set(square, piece);
          file++;
        }
      }
    }
    if (rank !== 0 || file !== 8)
      return Result.err(new FenError(InvalidFen.Board));
    return Result.ok(board);
  };
  var parsePockets = (pocketPart) => {
    if (pocketPart.length > 64)
      return Result.err(new FenError(InvalidFen.Pockets));
    const pockets = Material.empty();
    for (const c of pocketPart) {
      const piece = charToPiece(c);
      if (!piece)
        return Result.err(new FenError(InvalidFen.Pockets));
      pockets[piece.color][piece.role]++;
    }
    return Result.ok(pockets);
  };
  var parseCastlingFen = (board, castlingPart) => {
    let castlingRights = SquareSet.empty();
    if (castlingPart === "-")
      return Result.ok(castlingRights);
    for (const c of castlingPart) {
      const lower = c.toLowerCase();
      const color = c === lower ? "black" : "white";
      const rank = color === "white" ? 0 : 7;
      if ("a" <= lower && lower <= "h") {
        castlingRights = castlingRights.with(squareFromCoords(lower.charCodeAt(0) - "a".charCodeAt(0), rank));
      } else if (lower === "k" || lower === "q") {
        const rooksAndKings = board[color].intersect(SquareSet.backrank(color)).intersect(board.rook.union(board.king));
        const candidate = lower === "k" ? rooksAndKings.last() : rooksAndKings.first();
        castlingRights = castlingRights.with(defined(candidate) && board.rook.has(candidate) ? candidate : squareFromCoords(lower === "k" ? 7 : 0, rank));
      } else
        return Result.err(new FenError(InvalidFen.Castling));
    }
    if (COLORS.some((color) => SquareSet.backrank(color).intersect(castlingRights).size() > 2)) {
      return Result.err(new FenError(InvalidFen.Castling));
    }
    return Result.ok(castlingRights);
  };
  var parseRemainingChecks = (part) => {
    const parts = part.split("+");
    if (parts.length === 3 && parts[0] === "") {
      const white = parseSmallUint(parts[1]);
      const black = parseSmallUint(parts[2]);
      if (!defined(white) || white > 3 || !defined(black) || black > 3) {
        return Result.err(new FenError(InvalidFen.RemainingChecks));
      }
      return Result.ok(new RemainingChecks(3 - white, 3 - black));
    } else if (parts.length === 2) {
      const white = parseSmallUint(parts[0]);
      const black = parseSmallUint(parts[1]);
      if (!defined(white) || white > 3 || !defined(black) || black > 3) {
        return Result.err(new FenError(InvalidFen.RemainingChecks));
      }
      return Result.ok(new RemainingChecks(white, black));
    } else
      return Result.err(new FenError(InvalidFen.RemainingChecks));
  };
  var parseFen = (fen) => {
    const parts = fen.split(/[\s_]+/);
    const boardPart = parts.shift();
    let board;
    let pockets = Result.ok(void 0);
    if (boardPart.endsWith("]")) {
      const pocketStart = boardPart.indexOf("[");
      if (pocketStart === -1)
        return Result.err(new FenError(InvalidFen.Fen));
      board = parseBoardFen(boardPart.slice(0, pocketStart));
      pockets = parsePockets(boardPart.slice(pocketStart + 1, -1));
    } else {
      const pocketStart = nthIndexOf(boardPart, "/", 7);
      if (pocketStart === -1)
        board = parseBoardFen(boardPart);
      else {
        board = parseBoardFen(boardPart.slice(0, pocketStart));
        pockets = parsePockets(boardPart.slice(pocketStart + 1));
      }
    }
    let turn;
    const turnPart = parts.shift();
    if (!defined(turnPart) || turnPart === "w")
      turn = "white";
    else if (turnPart === "b")
      turn = "black";
    else
      return Result.err(new FenError(InvalidFen.Turn));
    return board.chain((board2) => {
      const castlingPart = parts.shift();
      const castlingRights = defined(castlingPart) ? parseCastlingFen(board2, castlingPart) : Result.ok(SquareSet.empty());
      const epPart = parts.shift();
      let epSquare;
      if (defined(epPart) && epPart !== "-") {
        epSquare = parseSquare(epPart);
        if (!defined(epSquare))
          return Result.err(new FenError(InvalidFen.EpSquare));
      }
      let halfmovePart = parts.shift();
      let earlyRemainingChecks;
      if (defined(halfmovePart) && halfmovePart.includes("+")) {
        earlyRemainingChecks = parseRemainingChecks(halfmovePart);
        halfmovePart = parts.shift();
      }
      const halfmoves = defined(halfmovePart) ? parseSmallUint(halfmovePart) : 0;
      if (!defined(halfmoves))
        return Result.err(new FenError(InvalidFen.Halfmoves));
      const fullmovesPart = parts.shift();
      const fullmoves = defined(fullmovesPart) ? parseSmallUint(fullmovesPart) : 1;
      if (!defined(fullmoves))
        return Result.err(new FenError(InvalidFen.Fullmoves));
      const remainingChecksPart = parts.shift();
      let remainingChecks = Result.ok(void 0);
      if (defined(remainingChecksPart)) {
        if (defined(earlyRemainingChecks))
          return Result.err(new FenError(InvalidFen.RemainingChecks));
        remainingChecks = parseRemainingChecks(remainingChecksPart);
      } else if (defined(earlyRemainingChecks)) {
        remainingChecks = earlyRemainingChecks;
      }
      if (parts.length > 0)
        return Result.err(new FenError(InvalidFen.Fen));
      return pockets.chain((pockets2) => castlingRights.chain((castlingRights2) => remainingChecks.map((remainingChecks2) => {
        return {
          board: board2,
          pockets: pockets2,
          turn,
          castlingRights: castlingRights2,
          remainingChecks: remainingChecks2,
          epSquare,
          halfmoves,
          fullmoves: Math.max(1, fullmoves)
        };
      })));
    });
  };
  var makePiece = (piece) => {
    let r = roleToChar(piece.role);
    if (piece.color === "white")
      r = r.toUpperCase();
    if (piece.promoted)
      r += "~";
    return r;
  };
  var makeBoardFen = (board) => {
    let fen = "";
    let empty = 0;
    for (let rank = 7; rank >= 0; rank--) {
      for (let file = 0; file < 8; file++) {
        const square = file + rank * 8;
        const piece = board.get(square);
        if (!piece)
          empty++;
        else {
          if (empty > 0) {
            fen += empty;
            empty = 0;
          }
          fen += makePiece(piece);
        }
        if (file === 7) {
          if (empty > 0) {
            fen += empty;
            empty = 0;
          }
          if (rank !== 0)
            fen += "/";
        }
      }
    }
    return fen;
  };
  var makePocket = (material) => ROLES.map((role) => roleToChar(role).repeat(material[role])).join("");
  var makePockets = (pocket) => makePocket(pocket.white).toUpperCase() + makePocket(pocket.black);
  var makeCastlingFen = (board, castlingRights) => {
    let fen = "";
    for (const color of COLORS) {
      const backrank = SquareSet.backrank(color);
      let king2 = board.kingOf(color);
      if (defined(king2) && !backrank.has(king2))
        king2 = void 0;
      const candidates = board.pieces(color, "rook").intersect(backrank);
      for (const rook2 of castlingRights.intersect(backrank).reversed()) {
        if (rook2 === candidates.first() && defined(king2) && rook2 < king2) {
          fen += color === "white" ? "Q" : "q";
        } else if (rook2 === candidates.last() && defined(king2) && king2 < rook2) {
          fen += color === "white" ? "K" : "k";
        } else {
          const file = FILE_NAMES[squareFile(rook2)];
          fen += color === "white" ? file.toUpperCase() : file;
        }
      }
    }
    return fen || "-";
  };
  var makeRemainingChecks = (checks) => `${checks.white}+${checks.black}`;
  var makeFen = (setup, opts) => [
    makeBoardFen(setup.board) + (setup.pockets ? `[${makePockets(setup.pockets)}]` : ""),
    setup.turn[0],
    makeCastlingFen(setup.board, setup.castlingRights),
    defined(setup.epSquare) ? makeSquare(setup.epSquare) : "-",
    ...setup.remainingChecks ? [makeRemainingChecks(setup.remainingChecks)] : [],
    ...(opts === null || opts === void 0 ? void 0 : opts.epd) ? [] : [Math.max(0, Math.min(setup.halfmoves, 9999)), Math.max(1, Math.min(setup.fullmoves, 9999))]
  ].join(" ");

  // node_modules/chessops/dist/san.js
  var makeSanWithoutSuffix = (pos, move3) => {
    let san = "";
    if (isDrop(move3)) {
      if (move3.role !== "pawn")
        san = roleToChar(move3.role).toUpperCase();
      san += "@" + makeSquare(move3.to);
    } else {
      const role = pos.board.getRole(move3.from);
      if (!role)
        return "--";
      if (role === "king" && (pos.board[pos.turn].has(move3.to) || Math.abs(move3.to - move3.from) === 2)) {
        san = move3.to > move3.from ? "O-O" : "O-O-O";
      } else {
        const capture = pos.board.occupied.has(move3.to) || role === "pawn" && squareFile(move3.from) !== squareFile(move3.to);
        if (role !== "pawn") {
          san = roleToChar(role).toUpperCase();
          let others;
          if (role === "king")
            others = kingAttacks(move3.to).intersect(pos.board.king);
          else if (role === "queen")
            others = queenAttacks(move3.to, pos.board.occupied).intersect(pos.board.queen);
          else if (role === "rook")
            others = rookAttacks(move3.to, pos.board.occupied).intersect(pos.board.rook);
          else if (role === "bishop")
            others = bishopAttacks(move3.to, pos.board.occupied).intersect(pos.board.bishop);
          else
            others = knightAttacks(move3.to).intersect(pos.board.knight);
          others = others.intersect(pos.board[pos.turn]).without(move3.from);
          if (others.nonEmpty()) {
            const ctx = pos.ctx();
            for (const from of others) {
              if (!pos.dests(from, ctx).has(move3.to))
                others = others.without(from);
            }
            if (others.nonEmpty()) {
              let row = false;
              let column = others.intersects(SquareSet.fromRank(squareRank(move3.from)));
              if (others.intersects(SquareSet.fromFile(squareFile(move3.from))))
                row = true;
              else
                column = true;
              if (column)
                san += FILE_NAMES[squareFile(move3.from)];
              if (row)
                san += RANK_NAMES[squareRank(move3.from)];
            }
          }
        } else if (capture)
          san = FILE_NAMES[squareFile(move3.from)];
        if (capture)
          san += "x";
        san += makeSquare(move3.to);
        if (move3.promotion)
          san += "=" + roleToChar(move3.promotion).toUpperCase();
      }
    }
    return san;
  };
  var makeSanAndPlay = (pos, move3) => {
    var _a;
    const san = makeSanWithoutSuffix(pos, move3);
    pos.play(move3);
    if ((_a = pos.outcome()) === null || _a === void 0 ? void 0 : _a.winner)
      return san + "#";
    if (pos.isCheck())
      return san + "+";
    return san;
  };
  var parseSan = (pos, san) => {
    const ctx = pos.ctx();
    const match = san.match(/^([NBRQK])?([a-h])?([1-8])?[-x]?([a-h][1-8])(?:=?([nbrqkNBRQK]))?[+#]?$/);
    if (!match) {
      let castlingSide2;
      if (san === "O-O" || san === "O-O+" || san === "O-O#")
        castlingSide2 = "h";
      else if (san === "O-O-O" || san === "O-O-O+" || san === "O-O-O#")
        castlingSide2 = "a";
      if (castlingSide2) {
        const rook2 = pos.castles.rook[pos.turn][castlingSide2];
        if (!defined(ctx.king) || !defined(rook2) || !pos.dests(ctx.king, ctx).has(rook2))
          return;
        return {
          from: ctx.king,
          to: rook2
        };
      }
      const match2 = san.match(/^([pnbrqkPNBRQK])?@([a-h][1-8])[+#]?$/);
      if (!match2)
        return;
      const move3 = {
        role: match2[1] ? charToRole(match2[1]) : "pawn",
        to: parseSquare(match2[2])
      };
      return pos.isLegal(move3, ctx) ? move3 : void 0;
    }
    const role = match[1] ? charToRole(match[1]) : "pawn";
    const to = parseSquare(match[4]);
    const promotion = match[5] ? charToRole(match[5]) : void 0;
    if (!!promotion !== (role === "pawn" && SquareSet.backranks().has(to)))
      return;
    if (promotion === "king" && pos.rules !== "antichess")
      return;
    let candidates = pos.board.pieces(pos.turn, role);
    if (role === "pawn" && !match[2])
      candidates = candidates.intersect(SquareSet.fromFile(squareFile(to)));
    else if (match[2])
      candidates = candidates.intersect(SquareSet.fromFile(match[2].charCodeAt(0) - "a".charCodeAt(0)));
    if (match[3])
      candidates = candidates.intersect(SquareSet.fromRank(match[3].charCodeAt(0) - "1".charCodeAt(0)));
    const pawnAdvance = role === "pawn" ? SquareSet.fromFile(squareFile(to)) : SquareSet.empty();
    candidates = candidates.intersect(pawnAdvance.union(attacks({ color: opposite2(pos.turn), role }, to, pos.board.occupied)));
    let from;
    for (const candidate of candidates) {
      if (pos.dests(candidate, ctx).has(to)) {
        if (defined(from))
          return;
        from = candidate;
      }
    }
    if (!defined(from))
      return;
    return {
      from,
      to,
      promotion
    };
  };

  // node_modules/chessops/dist/variant.js
  var Crazyhouse = class extends Position {
    constructor() {
      super("crazyhouse");
    }
    reset() {
      super.reset();
      this.pockets = Material.empty();
    }
    setupUnchecked(setup) {
      super.setupUnchecked(setup);
      this.board.promoted = setup.board.promoted.intersect(setup.board.occupied).diff(setup.board.king).diff(setup.board.pawn);
      this.pockets = setup.pockets ? setup.pockets.clone() : Material.empty();
    }
    static default() {
      const pos = new this();
      pos.reset();
      return pos;
    }
    static fromSetup(setup) {
      const pos = new this();
      pos.setupUnchecked(setup);
      return pos.validate().map((_) => pos);
    }
    clone() {
      return super.clone();
    }
    validate() {
      return super.validate().chain((_) => {
        var _a, _b;
        if ((_a = this.pockets) === null || _a === void 0 ? void 0 : _a.count("king")) {
          return Result.err(new PositionError(IllegalSetup.Kings));
        }
        if ((((_b = this.pockets) === null || _b === void 0 ? void 0 : _b.size()) || 0) + this.board.occupied.size() > 64) {
          return Result.err(new PositionError(IllegalSetup.Variant));
        }
        return Result.ok(void 0);
      });
    }
    hasInsufficientMaterial(color) {
      if (!this.pockets)
        return super.hasInsufficientMaterial(color);
      return this.board.occupied.size() + this.pockets.size() <= 3 && this.board.pawn.isEmpty() && this.board.promoted.isEmpty() && this.board.rooksAndQueens().isEmpty() && this.pockets.count("pawn") <= 0 && this.pockets.count("rook") <= 0 && this.pockets.count("queen") <= 0;
    }
    dropDests(ctx) {
      var _a, _b;
      const mask = this.board.occupied.complement().intersect(((_a = this.pockets) === null || _a === void 0 ? void 0 : _a[this.turn].hasNonPawns()) ? SquareSet.full() : ((_b = this.pockets) === null || _b === void 0 ? void 0 : _b[this.turn].hasPawns()) ? SquareSet.backranks().complement() : SquareSet.empty());
      ctx = ctx || this.ctx();
      if (defined(ctx.king) && ctx.checkers.nonEmpty()) {
        const checker = ctx.checkers.singleSquare();
        if (!defined(checker))
          return SquareSet.empty();
        return mask.intersect(between(checker, ctx.king));
      } else
        return mask;
    }
  };
  var Atomic = class extends Position {
    constructor() {
      super("atomic");
    }
    static default() {
      const pos = new this();
      pos.reset();
      return pos;
    }
    static fromSetup(setup) {
      const pos = new this();
      pos.setupUnchecked(setup);
      return pos.validate().map((_) => pos);
    }
    clone() {
      return super.clone();
    }
    validate() {
      if (this.board.occupied.isEmpty())
        return Result.err(new PositionError(IllegalSetup.Empty));
      if (this.board.king.size() > 2)
        return Result.err(new PositionError(IllegalSetup.Kings));
      const otherKing = this.board.kingOf(opposite2(this.turn));
      if (!defined(otherKing))
        return Result.err(new PositionError(IllegalSetup.Kings));
      if (this.kingAttackers(otherKing, this.turn, this.board.occupied).nonEmpty()) {
        return Result.err(new PositionError(IllegalSetup.OppositeCheck));
      }
      if (SquareSet.backranks().intersects(this.board.pawn)) {
        return Result.err(new PositionError(IllegalSetup.PawnsOnBackrank));
      }
      return Result.ok(void 0);
    }
    kingAttackers(square, attacker, occupied) {
      const attackerKings = this.board.pieces(attacker, "king");
      if (attackerKings.isEmpty() || kingAttacks(square).intersects(attackerKings)) {
        return SquareSet.empty();
      }
      return super.kingAttackers(square, attacker, occupied);
    }
    playCaptureAt(square, captured) {
      super.playCaptureAt(square, captured);
      this.board.take(square);
      for (const explode of kingAttacks(square).intersect(this.board.occupied).diff(this.board.pawn)) {
        const piece = this.board.take(explode);
        if ((piece === null || piece === void 0 ? void 0 : piece.role) === "rook")
          this.castles.discardRook(explode);
        if ((piece === null || piece === void 0 ? void 0 : piece.role) === "king")
          this.castles.discardColor(piece.color);
      }
    }
    hasInsufficientMaterial(color) {
      if (this.board.pieces(opposite2(color), "king").isEmpty())
        return false;
      if (this.board[color].diff(this.board.king).isEmpty())
        return true;
      if (this.board[opposite2(color)].diff(this.board.king).nonEmpty()) {
        if (this.board.occupied.equals(this.board.bishop.union(this.board.king))) {
          if (!this.board.bishop.intersect(this.board.white).intersects(SquareSet.darkSquares())) {
            return !this.board.bishop.intersect(this.board.black).intersects(SquareSet.lightSquares());
          }
          if (!this.board.bishop.intersect(this.board.white).intersects(SquareSet.lightSquares())) {
            return !this.board.bishop.intersect(this.board.black).intersects(SquareSet.darkSquares());
          }
        }
        return false;
      }
      if (this.board.queen.nonEmpty() || this.board.pawn.nonEmpty())
        return false;
      if (this.board.knight.union(this.board.bishop).union(this.board.rook).size() === 1)
        return true;
      if (this.board.occupied.equals(this.board.knight.union(this.board.king))) {
        return this.board.knight.size() <= 2;
      }
      return false;
    }
    dests(square, ctx) {
      ctx = ctx || this.ctx();
      let dests = SquareSet.empty();
      for (const to of pseudoDests(this, square, ctx)) {
        const after = this.clone();
        after.play({ from: square, to });
        const ourKing = after.board.kingOf(this.turn);
        if (defined(ourKing) && (!defined(after.board.kingOf(after.turn)) || after.kingAttackers(ourKing, after.turn, after.board.occupied).isEmpty())) {
          dests = dests.with(to);
        }
      }
      return dests;
    }
    isVariantEnd() {
      return !!this.variantOutcome();
    }
    variantOutcome(_ctx) {
      for (const color of COLORS) {
        if (this.board.pieces(color, "king").isEmpty())
          return { winner: opposite2(color) };
      }
      return;
    }
  };
  var Antichess = class extends Position {
    constructor() {
      super("antichess");
    }
    reset() {
      super.reset();
      this.castles = Castles.empty();
    }
    setupUnchecked(setup) {
      super.setupUnchecked(setup);
      this.castles = Castles.empty();
    }
    static default() {
      const pos = new this();
      pos.reset();
      return pos;
    }
    static fromSetup(setup) {
      const pos = new this();
      pos.setupUnchecked(setup);
      return pos.validate().map((_) => pos);
    }
    clone() {
      return super.clone();
    }
    validate() {
      if (this.board.occupied.isEmpty())
        return Result.err(new PositionError(IllegalSetup.Empty));
      if (this.board[opposite2(this.turn)].isEmpty())
        return Result.err(new PositionError(IllegalSetup.Variant));
      if (SquareSet.backranks().intersects(this.board.pawn)) {
        return Result.err(new PositionError(IllegalSetup.PawnsOnBackrank));
      }
      return Result.ok(void 0);
    }
    kingAttackers(_square, _attacker, _occupied) {
      return SquareSet.empty();
    }
    ctx() {
      const ctx = super.ctx();
      if (defined(this.epSquare) && pawnAttacks(opposite2(this.turn), this.epSquare).intersects(this.board.pieces(this.turn, "pawn"))) {
        ctx.mustCapture = true;
        return ctx;
      }
      const enemy = this.board[opposite2(this.turn)];
      for (const from of this.board[this.turn]) {
        if (pseudoDests(this, from, ctx).intersects(enemy)) {
          ctx.mustCapture = true;
          return ctx;
        }
      }
      return ctx;
    }
    dests(square, ctx) {
      ctx = ctx || this.ctx();
      const dests = pseudoDests(this, square, ctx);
      const enemy = this.board[opposite2(this.turn)];
      return dests.intersect(ctx.mustCapture ? defined(this.epSquare) && this.board.getRole(square) === "pawn" ? enemy.with(this.epSquare) : enemy : SquareSet.full());
    }
    hasInsufficientMaterial(color) {
      if (this.board[color].isEmpty())
        return false;
      if (this.board[opposite2(color)].isEmpty())
        return true;
      if (this.board.occupied.equals(this.board.bishop)) {
        const weSomeOnLight = this.board[color].intersects(SquareSet.lightSquares());
        const weSomeOnDark = this.board[color].intersects(SquareSet.darkSquares());
        const theyAllOnDark = this.board[opposite2(color)].isDisjoint(SquareSet.lightSquares());
        const theyAllOnLight = this.board[opposite2(color)].isDisjoint(SquareSet.darkSquares());
        return weSomeOnLight && theyAllOnDark || weSomeOnDark && theyAllOnLight;
      }
      if (this.board.occupied.equals(this.board.knight) && this.board.occupied.size() === 2) {
        return this.board.white.intersects(SquareSet.lightSquares()) !== this.board.black.intersects(SquareSet.darkSquares()) !== (this.turn === color);
      }
      return false;
    }
    isVariantEnd() {
      return this.board[this.turn].isEmpty();
    }
    variantOutcome(ctx) {
      ctx = ctx || this.ctx();
      if (ctx.variantEnd || this.isStalemate(ctx)) {
        return { winner: this.turn };
      }
      return;
    }
  };
  var KingOfTheHill = class extends Position {
    constructor() {
      super("kingofthehill");
    }
    static default() {
      const pos = new this();
      pos.reset();
      return pos;
    }
    static fromSetup(setup) {
      const pos = new this();
      pos.setupUnchecked(setup);
      return pos.validate().map((_) => pos);
    }
    clone() {
      return super.clone();
    }
    hasInsufficientMaterial(_color) {
      return false;
    }
    isVariantEnd() {
      return this.board.king.intersects(SquareSet.center());
    }
    variantOutcome(_ctx) {
      for (const color of COLORS) {
        if (this.board.pieces(color, "king").intersects(SquareSet.center()))
          return { winner: color };
      }
      return;
    }
  };
  var ThreeCheck = class extends Position {
    constructor() {
      super("3check");
    }
    reset() {
      super.reset();
      this.remainingChecks = RemainingChecks.default();
    }
    setupUnchecked(setup) {
      var _a;
      super.setupUnchecked(setup);
      this.remainingChecks = ((_a = setup.remainingChecks) === null || _a === void 0 ? void 0 : _a.clone()) || RemainingChecks.default();
    }
    static default() {
      const pos = new this();
      pos.reset();
      return pos;
    }
    static fromSetup(setup) {
      const pos = new this();
      pos.setupUnchecked(setup);
      return pos.validate().map((_) => pos);
    }
    clone() {
      return super.clone();
    }
    hasInsufficientMaterial(color) {
      return this.board.pieces(color, "king").equals(this.board[color]);
    }
    isVariantEnd() {
      return !!this.remainingChecks && (this.remainingChecks.white <= 0 || this.remainingChecks.black <= 0);
    }
    variantOutcome(_ctx) {
      if (this.remainingChecks) {
        for (const color of COLORS) {
          if (this.remainingChecks[color] <= 0)
            return { winner: color };
        }
      }
      return;
    }
  };
  var racingKingsBoard = () => {
    const board = Board.empty();
    board.occupied = new SquareSet(65535, 0);
    board.promoted = SquareSet.empty();
    board.white = new SquareSet(61680, 0);
    board.black = new SquareSet(3855, 0);
    board.pawn = SquareSet.empty();
    board.knight = new SquareSet(6168, 0);
    board.bishop = new SquareSet(9252, 0);
    board.rook = new SquareSet(16962, 0);
    board.queen = new SquareSet(129, 0);
    board.king = new SquareSet(33024, 0);
    return board;
  };
  var RacingKings = class extends Position {
    constructor() {
      super("racingkings");
    }
    reset() {
      this.board = racingKingsBoard();
      this.pockets = void 0;
      this.turn = "white";
      this.castles = Castles.empty();
      this.epSquare = void 0;
      this.remainingChecks = void 0;
      this.halfmoves = 0;
      this.fullmoves = 1;
    }
    setupUnchecked(setup) {
      super.setupUnchecked(setup);
      this.castles = Castles.empty();
    }
    static default() {
      const pos = new this();
      pos.reset();
      return pos;
    }
    static fromSetup(setup) {
      const pos = new this();
      pos.setupUnchecked(setup);
      return pos.validate().map((_) => pos);
    }
    clone() {
      return super.clone();
    }
    validate() {
      if (this.isCheck() || this.board.pawn.nonEmpty())
        return Result.err(new PositionError(IllegalSetup.Variant));
      return super.validate();
    }
    dests(square, ctx) {
      ctx = ctx || this.ctx();
      let dests = SquareSet.empty();
      for (const to of super.dests(square, ctx)) {
        const move3 = { from: square, to };
        const after = this.clone();
        after.play(move3);
        if (!after.isCheck())
          dests = dests.with(to);
      }
      return dests;
    }
    hasInsufficientMaterial(_color) {
      return false;
    }
    isVariantEnd() {
      const goal = SquareSet.fromRank(7);
      const inGoal = this.board.king.intersect(goal);
      if (inGoal.isEmpty())
        return false;
      if (this.turn === "white" || inGoal.intersects(this.board.black))
        return true;
      const blackKing = this.board.kingOf("black");
      if (defined(blackKing)) {
        const occ = this.board.occupied.without(blackKing);
        for (const target of kingAttacks(blackKing).intersect(goal).diff(this.board.black)) {
          if (this.kingAttackers(target, "white", occ).isEmpty())
            return false;
        }
      }
      return true;
    }
    variantOutcome(ctx) {
      if (ctx ? !ctx.variantEnd : !this.isVariantEnd())
        return;
      const goal = SquareSet.fromRank(7);
      const blackInGoal = this.board.pieces("black", "king").intersects(goal);
      const whiteInGoal = this.board.pieces("white", "king").intersects(goal);
      if (blackInGoal && !whiteInGoal)
        return { winner: "black" };
      if (whiteInGoal && !blackInGoal)
        return { winner: "white" };
      return { winner: void 0 };
    }
  };
  var hordeBoard = () => {
    const board = Board.empty();
    board.occupied = new SquareSet(4294967295, 4294901862);
    board.promoted = SquareSet.empty();
    board.white = new SquareSet(4294967295, 102);
    board.black = new SquareSet(0, 4294901760);
    board.pawn = new SquareSet(4294967295, 16711782);
    board.knight = new SquareSet(0, 1107296256);
    board.bishop = new SquareSet(0, 603979776);
    board.rook = new SquareSet(0, 2164260864);
    board.queen = new SquareSet(0, 134217728);
    board.king = new SquareSet(0, 268435456);
    return board;
  };
  var Horde = class extends Position {
    constructor() {
      super("horde");
    }
    reset() {
      this.board = hordeBoard();
      this.pockets = void 0;
      this.turn = "white";
      this.castles = Castles.default();
      this.castles.discardColor("white");
      this.epSquare = void 0;
      this.remainingChecks = void 0;
      this.halfmoves = 0;
      this.fullmoves = 1;
    }
    static default() {
      const pos = new this();
      pos.reset();
      return pos;
    }
    static fromSetup(setup) {
      const pos = new this();
      pos.setupUnchecked(setup);
      return pos.validate().map((_) => pos);
    }
    clone() {
      return super.clone();
    }
    validate() {
      if (this.board.occupied.isEmpty())
        return Result.err(new PositionError(IllegalSetup.Empty));
      if (this.board.king.size() !== 1)
        return Result.err(new PositionError(IllegalSetup.Kings));
      const otherKing = this.board.kingOf(opposite2(this.turn));
      if (defined(otherKing) && this.kingAttackers(otherKing, this.turn, this.board.occupied).nonEmpty()) {
        return Result.err(new PositionError(IllegalSetup.OppositeCheck));
      }
      for (const color of COLORS) {
        const backranks = this.board.pieces(color, "king").isEmpty() ? SquareSet.backrank(opposite2(color)) : SquareSet.backranks();
        if (this.board.pieces(color, "pawn").intersects(backranks)) {
          return Result.err(new PositionError(IllegalSetup.PawnsOnBackrank));
        }
      }
      return Result.ok(void 0);
    }
    hasInsufficientMaterial(color) {
      if (this.board.pieces(color, "king").nonEmpty())
        return false;
      const oppositeSquareColor = (squareColor) => squareColor === "light" ? "dark" : "light";
      const coloredSquares = (squareColor) => squareColor === "light" ? SquareSet.lightSquares() : SquareSet.darkSquares();
      const hasBishopPair = (side) => {
        const bishops = this.board.pieces(side, "bishop");
        return bishops.intersects(SquareSet.darkSquares()) && bishops.intersects(SquareSet.lightSquares());
      };
      const horde = MaterialSide.fromBoard(this.board, color);
      const hordeBishops = (squareColor) => coloredSquares(squareColor).intersect(this.board.pieces(color, "bishop")).size();
      const hordeBishopColor = hordeBishops("light") >= 1 ? "light" : "dark";
      const hordeNum = horde.pawn + horde.knight + horde.rook + horde.queen + Math.min(hordeBishops("dark"), 2) + Math.min(hordeBishops("light"), 2);
      const pieces = MaterialSide.fromBoard(this.board, opposite2(color));
      const piecesBishops = (squareColor) => coloredSquares(squareColor).intersect(this.board.pieces(opposite2(color), "bishop")).size();
      const piecesNum = pieces.size();
      const piecesOfRoleNot = (piece) => piecesNum - piece;
      if (hordeNum === 0)
        return true;
      if (hordeNum >= 4) {
        return false;
      }
      if ((horde.pawn >= 1 || horde.queen >= 1) && hordeNum >= 2) {
        return false;
      }
      if (horde.rook >= 1 && hordeNum >= 2) {
        if (!(hordeNum === 2 && horde.rook === 1 && horde.bishop === 1 && piecesOfRoleNot(piecesBishops(hordeBishopColor)) === 1)) {
          return false;
        }
      }
      if (hordeNum === 1) {
        if (piecesNum === 1) {
          return true;
        } else if (horde.queen === 1) {
          return !(pieces.pawn >= 1 || pieces.rook >= 1 || piecesBishops("light") >= 2 || piecesBishops("dark") >= 2);
        } else if (horde.pawn === 1) {
          const pawnSquare = this.board.pieces(color, "pawn").last();
          const promoteToQueen = this.clone();
          promoteToQueen.board.set(pawnSquare, { color, role: "queen" });
          const promoteToKnight = this.clone();
          promoteToKnight.board.set(pawnSquare, { color, role: "knight" });
          return promoteToQueen.hasInsufficientMaterial(color) && promoteToKnight.hasInsufficientMaterial(color);
        } else if (horde.rook === 1) {
          return !(pieces.pawn >= 2 || pieces.rook >= 1 && pieces.pawn >= 1 || pieces.rook >= 1 && pieces.knight >= 1 || pieces.pawn >= 1 && pieces.knight >= 1);
        } else if (horde.bishop === 1) {
          return !// The king can be mated on A1 if there is a pawn/opposite-color-bishop
          // on A2 and an opposite-color-bishop on B1.
          // If black has two or more pawns, white gets the benefit of the doubt;
          // there is an outside chance that white promotes its pawns to
          // opposite-color-bishops and selfmates theirself.
          // Every other case that the king is mated by the bishop requires that
          // black has two pawns or two opposite-color-bishop or a pawn and an
          // opposite-color-bishop.
          // For example a king on A3 can be mated if there is
          // a pawn/opposite-color-bishop on A4, a pawn/opposite-color-bishop on
          // B3, a pawn/bishop/rook/queen on A2 and any other piece on B2.
          (piecesBishops(oppositeSquareColor(hordeBishopColor)) >= 2 || piecesBishops(oppositeSquareColor(hordeBishopColor)) >= 1 && pieces.pawn >= 1 || pieces.pawn >= 2);
        } else if (horde.knight === 1) {
          return !// The king on A1 can be smother mated by a knight on C2 if there is
          // a pawn/knight/bishop on B2, a knight/rook on B1 and any other piece
          // on A2.
          // Moreover, when black has four or more pieces and two of them are
          // pawns, black can promote their pawns and selfmate theirself.
          (piecesNum >= 4 && (pieces.knight >= 2 || pieces.pawn >= 2 || pieces.rook >= 1 && pieces.knight >= 1 || pieces.rook >= 1 && pieces.bishop >= 1 || pieces.knight >= 1 && pieces.bishop >= 1 || pieces.rook >= 1 && pieces.pawn >= 1 || pieces.knight >= 1 && pieces.pawn >= 1 || pieces.bishop >= 1 && pieces.pawn >= 1 || hasBishopPair(opposite2(color)) && pieces.pawn >= 1) && (piecesBishops("dark") < 2 || piecesOfRoleNot(piecesBishops("dark")) >= 3) && (piecesBishops("light") < 2 || piecesOfRoleNot(piecesBishops("light")) >= 3));
        }
      } else if (hordeNum === 2) {
        if (piecesNum === 1) {
          return true;
        } else if (horde.knight === 2) {
          return pieces.pawn + pieces.bishop + pieces.knight < 1;
        } else if (hasBishopPair(color)) {
          return !// A king on A1 obstructed by a pawn/bishop on A2 is mated
          // by the bishop pair.
          (pieces.pawn >= 1 || pieces.bishop >= 1 || // A pawn/bishop/knight on B4, a pawn/bishop/rook/queen on
          // A4 and the king on A3 enable Boden's mate by the bishop
          // pair. In every other case white cannot win.
          pieces.knight >= 1 && pieces.rook + pieces.queen >= 1);
        } else if (horde.bishop >= 1 && horde.knight >= 1) {
          return !// A king on A1 obstructed by a pawn/opposite-color-bishop on
          // A2 is mated by a knight on D2 and a bishop on C3.
          (pieces.pawn >= 1 || piecesBishops(oppositeSquareColor(hordeBishopColor)) >= 1 || // A king on A1 bounded by two friendly pieces on A2 and B1 is
          // mated when the knight moves from D4 to C2 so that both the
          // knight and the bishop deliver check.
          piecesOfRoleNot(piecesBishops(hordeBishopColor)) >= 3);
        } else {
          return !// A king on A1 obstructed by a pawn/opposite-bishop/knight
          // on A2 and a opposite-bishop/knight on B1 is mated by two
          // bishops on B2 and C3. This position is theoretically
          // achievable even when black has two pawns or when they
          // have a pawn and an opposite color bishop.
          (pieces.pawn >= 1 && piecesBishops(oppositeSquareColor(hordeBishopColor)) >= 1 || pieces.pawn >= 1 && pieces.knight >= 1 || piecesBishops(oppositeSquareColor(hordeBishopColor)) >= 1 && pieces.knight >= 1 || piecesBishops(oppositeSquareColor(hordeBishopColor)) >= 2 || pieces.knight >= 2 || pieces.pawn >= 2);
        }
      } else if (hordeNum === 3) {
        if (horde.knight === 2 && horde.bishop === 1 || horde.knight === 3 || hasBishopPair(color)) {
          return false;
        } else {
          return piecesNum === 1;
        }
      }
      return true;
    }
    isVariantEnd() {
      return this.board.white.isEmpty() || this.board.black.isEmpty();
    }
    variantOutcome(_ctx) {
      if (this.board.white.isEmpty())
        return { winner: "black" };
      if (this.board.black.isEmpty())
        return { winner: "white" };
      return;
    }
  };
  var defaultPosition = (rules) => {
    switch (rules) {
      case "chess":
        return Chess.default();
      case "antichess":
        return Antichess.default();
      case "atomic":
        return Atomic.default();
      case "horde":
        return Horde.default();
      case "racingkings":
        return RacingKings.default();
      case "kingofthehill":
        return KingOfTheHill.default();
      case "3check":
        return ThreeCheck.default();
      case "crazyhouse":
        return Crazyhouse.default();
    }
  };
  var setupPosition = (rules, setup) => {
    switch (rules) {
      case "chess":
        return Chess.fromSetup(setup);
      case "antichess":
        return Antichess.fromSetup(setup);
      case "atomic":
        return Atomic.fromSetup(setup);
      case "horde":
        return Horde.fromSetup(setup);
      case "racingkings":
        return RacingKings.fromSetup(setup);
      case "kingofthehill":
        return KingOfTheHill.fromSetup(setup);
      case "3check":
        return ThreeCheck.fromSetup(setup);
      case "crazyhouse":
        return Crazyhouse.fromSetup(setup);
    }
  };

  // node_modules/chessops/dist/pgn.js
  var defaultGame = (initHeaders = defaultHeaders) => ({
    headers: initHeaders(),
    moves: new Node()
  });
  var Node = class {
    constructor() {
      this.children = [];
    }
    *mainlineNodes() {
      let node = this;
      while (node.children.length) {
        const child = node.children[0];
        yield child;
        node = child;
      }
    }
    *mainline() {
      for (const child of this.mainlineNodes())
        yield child.data;
    }
    end() {
      let node = this;
      while (node.children.length)
        node = node.children[0];
      return node;
    }
  };
  var ChildNode = class extends Node {
    constructor(data) {
      super();
      this.data = data;
    }
  };
  var transform = (node, ctx, f) => {
    const root = new Node();
    const stack = [
      {
        before: node,
        after: root,
        ctx
      }
    ];
    let frame;
    while (frame = stack.pop()) {
      for (let childIndex = 0; childIndex < frame.before.children.length; childIndex++) {
        const ctx2 = childIndex < frame.before.children.length - 1 ? frame.ctx.clone() : frame.ctx;
        const childBefore = frame.before.children[childIndex];
        const data = f(ctx2, childBefore.data, childIndex);
        if (defined(data)) {
          const childAfter = new ChildNode(data);
          frame.after.children.push(childAfter);
          stack.push({
            before: childBefore,
            after: childAfter,
            ctx: ctx2
          });
        }
      }
    }
    return root;
  };
  var makeOutcome = (outcome) => {
    if (!outcome)
      return "*";
    else if (outcome.winner === "white")
      return "1-0";
    else if (outcome.winner === "black")
      return "0-1";
    else
      return "1/2-1/2";
  };
  var parseOutcome = (s) => {
    if (s === "1-0" || s === "1\u20130" || s === "1\u20140")
      return { winner: "white" };
    else if (s === "0-1" || s === "0\u20131" || s === "0\u20141")
      return { winner: "black" };
    else if (s === "1/2-1/2" || s === "1/2\u20131/2" || s === "1/2\u20141/2")
      return { winner: void 0 };
    else
      return;
  };
  var defaultHeaders = () => /* @__PURE__ */ new Map([
    ["Event", "?"],
    ["Site", "?"],
    ["Date", "????.??.??"],
    ["Round", "?"],
    ["White", "?"],
    ["Black", "?"],
    ["Result", "*"]
  ]);
  var BOM = "\uFEFF";
  var isWhitespace = (line) => /^\s*$/.test(line);
  var isCommentLine = (line) => line.startsWith("%");
  var PgnError = class extends Error {
  };
  var PgnParser = class {
    constructor(emitGame, initHeaders = defaultHeaders, maxBudget = 1e6) {
      this.emitGame = emitGame;
      this.initHeaders = initHeaders;
      this.maxBudget = maxBudget;
      this.lineBuf = [];
      this.resetGame();
      this.state = 0;
    }
    resetGame() {
      this.budget = this.maxBudget;
      this.found = false;
      this.state = 1;
      this.game = defaultGame(this.initHeaders);
      this.stack = [{ parent: this.game.moves, root: true }];
      this.commentBuf = [];
    }
    consumeBudget(cost) {
      this.budget -= cost;
      if (this.budget < 0)
        throw new PgnError("ERR_PGN_BUDGET");
    }
    parse(data, options) {
      if (this.budget < 0)
        return;
      try {
        let idx = 0;
        for (; ; ) {
          const nlIdx = data.indexOf("\n", idx);
          if (nlIdx === -1) {
            break;
          }
          const crIdx = nlIdx > idx && data[nlIdx - 1] === "\r" ? nlIdx - 1 : nlIdx;
          this.consumeBudget(nlIdx - idx);
          this.lineBuf.push(data.slice(idx, crIdx));
          idx = nlIdx + 1;
          this.handleLine();
        }
        this.consumeBudget(data.length - idx);
        this.lineBuf.push(data.slice(idx));
        if (!(options === null || options === void 0 ? void 0 : options.stream)) {
          this.handleLine();
          this.emit(void 0);
        }
      } catch (err) {
        this.emit(err);
      }
    }
    handleLine() {
      let freshLine = true;
      let line = this.lineBuf.join("");
      this.lineBuf = [];
      if (this.state === 3 && line.startsWith("["))
        this.emit(void 0);
      continuedLine: for (; ; ) {
        switch (this.state) {
          case 0:
            if (line.startsWith(BOM))
              line = line.slice(BOM.length);
            this.state = 1;
          // fall through
          case 1:
            if (isWhitespace(line) || isCommentLine(line))
              return;
            this.found = true;
            this.state = 2;
          // fall through
          case 2: {
            if (isCommentLine(line))
              return;
            let moreHeaders = true;
            while (moreHeaders) {
              moreHeaders = false;
              line = line.replace(
                // Until a quote closes the value, but only if followed by ] or
                // the end of the line (ignoring whitespace).
                /^\s*\[([A-Za-z0-9][A-Za-z0-9_+#=:-]*)\s+"((?:[^"\\]|\\.|"(?![ \t]*(?:\]|$)))*)"[ \t]*(?:\]|$)/,
                (_match, headerName, headerValue) => {
                  this.consumeBudget(200);
                  this.handleHeader(headerName, headerValue.replace(/\\(["\\])/g, "$1"));
                  moreHeaders = true;
                  freshLine = false;
                  return "";
                }
              );
            }
            if (isWhitespace(line))
              return;
            this.state = 3;
          }
          case 3: {
            if (freshLine) {
              if (isCommentLine(line))
                return;
              if (isWhitespace(line))
                return this.emit(void 0);
            }
            const tokenRegex = /(?:[NBKRQ]?[a-h]?[1-8]?[-x]?[a-h][1-8](?:=?[nbrqkNBRQK])?|[pnbrqkPNBRQK]?@[a-h][1-8]|[O0o][-–—][O0o](?:[-–—][O0o])?)[+#]?|--|Z0|0000|@@@@|{|;|\$\d{1,4}|[?!]{1,2}|\(|\)|\*|1[-–—]0|0[-–—]1|1\/2[-–—]1\/2/g;
            let match;
            while (match = tokenRegex.exec(line)) {
              const frame = this.stack[this.stack.length - 1];
              let token = match[0];
              if (token === ";")
                return;
              else if (token.startsWith("$"))
                this.handleNag(parseInt(token.slice(1), 10));
              else if (token === "!")
                this.handleNag(1);
              else if (token === "?")
                this.handleNag(2);
              else if (token === "!!")
                this.handleNag(3);
              else if (token === "??")
                this.handleNag(4);
              else if (token === "!?")
                this.handleNag(5);
              else if (token === "?!")
                this.handleNag(6);
              else if (token === "1-0" || token === "1\u20130" || token === "1\u20140" || token === "0-1" || token === "0\u20131" || token === "0\u20141" || token === "1/2-1/2" || token === "1/2\u20131/2" || token === "1/2\u20141/2" || token === "*") {
                if (this.stack.length === 1 && token !== "*")
                  this.handleHeader("Result", token);
              } else if (token === "(") {
                this.consumeBudget(100);
                this.stack.push({ parent: frame.parent, root: false });
              } else if (token === ")") {
                if (this.stack.length > 1)
                  this.stack.pop();
              } else if (token === "{") {
                const openIndex = tokenRegex.lastIndex;
                const beginIndex = line[openIndex] === " " ? openIndex + 1 : openIndex;
                line = line.slice(beginIndex);
                this.state = 4;
                continue continuedLine;
              } else {
                this.consumeBudget(100);
                if (token.startsWith("O") || token.startsWith("0") || token.startsWith("o")) {
                  token = token.replace(/[0o]/g, "O").replace(/[–—]/g, "-");
                } else if (token === "Z0" || token === "0000" || token === "@@@@")
                  token = "--";
                if (frame.node)
                  frame.parent = frame.node;
                frame.node = new ChildNode({
                  san: token,
                  startingComments: frame.startingComments
                });
                frame.startingComments = void 0;
                frame.root = false;
                frame.parent.children.push(frame.node);
              }
            }
            return;
          }
          case 4: {
            const closeIndex = line.indexOf("}");
            if (closeIndex === -1) {
              this.commentBuf.push(line);
              return;
            } else {
              const endIndex = closeIndex > 0 && line[closeIndex - 1] === " " ? closeIndex - 1 : closeIndex;
              this.commentBuf.push(line.slice(0, endIndex));
              this.handleComment();
              line = line.slice(closeIndex);
              this.state = 3;
              freshLine = false;
            }
          }
        }
      }
    }
    handleHeader(name, value) {
      this.game.headers.set(name, name === "Result" ? makeOutcome(parseOutcome(value)) : value);
    }
    handleNag(nag) {
      var _a;
      this.consumeBudget(50);
      const frame = this.stack[this.stack.length - 1];
      if (frame.node) {
        (_a = frame.node.data).nags || (_a.nags = []);
        frame.node.data.nags.push(nag);
      }
    }
    handleComment() {
      var _a, _b;
      this.consumeBudget(100);
      const frame = this.stack[this.stack.length - 1];
      const comment = this.commentBuf.join("\n");
      this.commentBuf = [];
      if (frame.node) {
        (_a = frame.node.data).comments || (_a.comments = []);
        frame.node.data.comments.push(comment);
      } else if (frame.root) {
        (_b = this.game).comments || (_b.comments = []);
        this.game.comments.push(comment);
      } else {
        frame.startingComments || (frame.startingComments = []);
        frame.startingComments.push(comment);
      }
    }
    emit(err) {
      if (this.state === 4)
        this.handleComment();
      if (err)
        return this.emitGame(this.game, err);
      if (this.found)
        this.emitGame(this.game, void 0);
      this.resetGame();
    }
  };
  var parsePgn = (pgn, initHeaders = defaultHeaders) => {
    const games = [];
    new PgnParser((game) => games.push(game), initHeaders, NaN).parse(pgn);
    return games;
  };
  var parseVariant = (variant) => {
    switch ((variant || "chess").toLowerCase()) {
      case "chess":
      case "chess960":
      case "chess 960":
      case "standard":
      case "from position":
      case "classical":
      case "normal":
      case "fischerandom":
      // Cute Chess
      case "fischerrandom":
      case "fischer random":
      case "wild/0":
      case "wild/1":
      case "wild/2":
      case "wild/3":
      case "wild/4":
      case "wild/5":
      case "wild/6":
      case "wild/7":
      case "wild/8":
      case "wild/8a":
        return "chess";
      case "crazyhouse":
      case "crazy house":
      case "house":
      case "zh":
        return "crazyhouse";
      case "king of the hill":
      case "koth":
      case "kingofthehill":
        return "kingofthehill";
      case "three-check":
      case "three check":
      case "threecheck":
      case "three check chess":
      case "3-check":
      case "3 check":
      case "3check":
        return "3check";
      case "antichess":
      case "anti chess":
      case "anti":
        return "antichess";
      case "atomic":
      case "atom":
      case "atomic chess":
        return "atomic";
      case "horde":
      case "horde chess":
        return "horde";
      case "racing kings":
      case "racingkings":
      case "racing":
      case "race":
        return "racingkings";
      default:
        return;
    }
  };
  var startingPosition = (headers) => {
    const rules = parseVariant(headers.get("Variant"));
    if (!rules)
      return Result.err(new PositionError(IllegalSetup.Variant));
    const fen = headers.get("FEN");
    if (fen)
      return parseFen(fen).chain((setup) => setupPosition(rules, setup));
    else
      return Result.ok(defaultPosition(rules));
  };
  function parseCommentShapeColor(str) {
    switch (str) {
      case "G":
        return "green";
      case "R":
        return "red";
      case "Y":
        return "yellow";
      case "B":
        return "blue";
      default:
        return;
    }
  }
  var parseCommentShape = (str) => {
    const color = parseCommentShapeColor(str.slice(0, 1));
    const from = parseSquare(str.slice(1, 3));
    const to = parseSquare(str.slice(3, 5));
    if (!color || !defined(from))
      return;
    if (str.length === 3)
      return { color, from, to: from };
    if (str.length === 5 && defined(to))
      return { color, from, to };
    return;
  };
  var parseComment = (comment) => {
    let emt, clock, evaluation;
    const shapes = [];
    const text = comment.replace(/\s?\[%(emt|clk)\s(\d{1,5}):(\d{1,2}):(\d{1,2}(?:\.\d{0,3})?)\]\s?/g, (_, annotation, hours, minutes, seconds) => {
      const value = parseInt(hours, 10) * 3600 + parseInt(minutes, 10) * 60 + parseFloat(seconds);
      if (annotation === "emt")
        emt = value;
      else if (annotation === "clk")
        clock = value;
      return "  ";
    }).replace(/\s?\[%(?:csl|cal)\s([RGYB][a-h][1-8](?:[a-h][1-8])?(?:,[RGYB][a-h][1-8](?:[a-h][1-8])?)*)\]\s?/g, (_, arrows) => {
      for (const arrow of arrows.split(",")) {
        shapes.push(parseCommentShape(arrow));
      }
      return "  ";
    }).replace(/\s?\[%eval\s(?:#([+-]?\d{1,5})|([+-]?(?:\d{1,5}|\d{0,5}\.\d{1,2})))(?:,(\d{1,5}))?\]\s?/g, (_, mate, pawns, d) => {
      const depth = d && parseInt(d, 10);
      evaluation = mate ? { mate: parseInt(mate, 10), depth } : { pawns: parseFloat(pawns), depth };
      return "  ";
    }).trim();
    return {
      text,
      shapes,
      emt,
      clock,
      evaluation
    };
  };

  // node_modules/@lichess-org/pgn-viewer/dist/path.js
  var Path = class _Path {
    constructor(path) {
      this.path = path;
      this.size = () => this.path.length / 2;
      this.head = () => this.path.slice(0, 2);
      this.tail = () => new _Path(this.path.slice(2));
      this.init = () => new _Path(this.path.slice(0, -2));
      this.last = () => this.path.slice(-2);
      this.empty = () => this.path === "";
      this.contains = (other) => this.path.startsWith(other.path);
      this.isChildOf = (parent) => this.init() === parent;
      this.append = (id) => new _Path(this.path + id);
      this.equals = (other) => this.path === other.path;
    }
  };
  Path.root = new Path("");

  // node_modules/@lichess-org/pgn-viewer/dist/game.js
  var Game = class {
    constructor(initial2, moves, players, metadata) {
      this.initial = initial2;
      this.moves = moves;
      this.players = players;
      this.metadata = metadata;
      this.nodeAt = (path) => nodeAtPathFrom(this.moves, path);
      this.dataAt = (path) => {
        const node = this.nodeAt(path);
        return node ? isMoveNode(node) ? node.data : this.initial : void 0;
      };
      this.title = () => this.players.white.name ? [
        this.players.white.title,
        this.players.white.name,
        "vs",
        this.players.black.title,
        this.players.black.name
      ].filter((x) => x && !!x.trim()).join("_").replace(" ", "-") : "lichess-pgn-viewer";
      this.pathAtMainlinePly = (ply) => {
        var _a;
        return ply === 0 ? Path.root : ((_a = this.mainline[Math.max(0, Math.min(this.mainline.length - 1, ply === "last" ? 9999 : ply - 1))]) === null || _a === void 0 ? void 0 : _a.path) || Path.root;
      };
      this.hasPlayerName = () => {
        var _a, _b;
        var _c;
        return !!((_c = (_a = this.players.white) === null || _a === void 0 ? void 0 : _a.name) !== null && _c !== void 0 ? _c : (_b = this.players.black) === null || _b === void 0 ? void 0 : _b.name);
      };
      this.mainline = Array.from(this.moves.mainline());
      markRepetitions(this.initial, this.mainline);
    }
  };
  var childById = (node, id) => node.children.find((c) => c.data.path.last() === id);
  var nodeAtPathFrom = (node, path) => {
    if (path.empty())
      return node;
    const child = childById(node, path.head());
    return child ? nodeAtPathFrom(child, path.tail()) : void 0;
  };
  var isMoveNode = (n) => "data" in n;
  var isMoveData = (d) => "uci" in d;
  var fenToEpd = (fen) => fen.split(" ").slice(0, 4).join(" ");
  var markRepetitions = (initial2, mainline) => {
    if (!mainline.length)
      return;
    const positions = [initial2.fen, ...mainline.map((m) => m.fen)];
    const finalEpd = fenToEpd(positions[positions.length - 1]);
    const occurrences = [];
    positions.forEach((fen, i) => {
      if (fenToEpd(fen) === finalEpd)
        occurrences.push(i);
    });
    if (occurrences.length < 3)
      return;
    occurrences.forEach((positionIndex, i) => {
      const move3 = mainline[positionIndex - 1];
      if (move3)
        move3.repetition = Math.min(i + 1, 5);
    });
  };

  // node_modules/@lichess-org/pgn-viewer/dist/pgn.js
  var State = class _State {
    constructor(pos, path, clocks) {
      this.pos = pos;
      this.path = path;
      this.clocks = clocks;
      this.clone = () => new _State(this.pos.clone(), this.path, { ...this.clocks });
    }
  };
  var parseComments = (strings) => {
    const comments = strings.map((comment) => parseComment(comment.replace(/\[%anno(?:\s+[^\]]*)?\]\s*/g, "")));
    const reduceTimes = (times) => times.reduce((last, time) => typeof time === "undefined" ? last : time, void 0);
    return {
      texts: comments.map((c) => eraseTagsFromCommentText(c.text)).filter((t) => !!t),
      shapes: comments.flatMap((c) => c.shapes),
      clock: reduceTimes(comments.map((c) => c.clock)),
      emt: reduceTimes(comments.map((c) => c.emt))
    };
  };
  var eraseTagsFromCommentText = (text) => text.replace(/\s?\[%[^\]]+\]/g, "").trim();
  var makeGame = (pgn, lichess = false) => {
    var _a, _b;
    var _c, _d, _e;
    const game = parsePgn(pgn)[0] || parsePgn("*")[0];
    const start5 = startingPosition(game.headers).unwrap();
    const fen = makeFen(start5.toSetup());
    const comments = parseComments((_c = game.comments) !== null && _c !== void 0 ? _c : []);
    const headers = new Map(Array.from(game.headers, ([key, value]) => [key.toLowerCase(), value]));
    const metadata = makeMetadata(headers, lichess);
    const initial2 = {
      fen,
      turn: start5.turn,
      check: start5.isCheck(),
      pos: start5.clone(),
      comments: comments.texts,
      shapes: comments.shapes,
      clocks: {
        white: (_d = (_a = metadata.timeControl) === null || _a === void 0 ? void 0 : _a.initial) !== null && _d !== void 0 ? _d : comments.clock,
        black: (_e = (_b = metadata.timeControl) === null || _b === void 0 ? void 0 : _b.initial) !== null && _e !== void 0 ? _e : comments.clock
      }
    };
    const moves = makeMoves(start5, game.moves, metadata);
    const players = makePlayers(headers, metadata);
    return new Game(initial2, moves, players, metadata);
  };
  var makeMoves = (start5, moves, metadata) => transform(moves, new State(start5, Path.root, {}), (state, node, _index) => {
    var _a, _b, _c;
    const move3 = parseSan(state.pos, node.san);
    if (!move3)
      return void 0;
    const moveId = scalachessCharPair(move3);
    const path = state.path.append(moveId);
    const san = makeSanAndPlay(state.pos, move3);
    state.path = path;
    const setup = state.pos.toSetup();
    const comments = parseComments((_a = node.comments) !== null && _a !== void 0 ? _a : []);
    const startingComments = parseComments((_b = node.startingComments) !== null && _b !== void 0 ? _b : []);
    const shapes = [...comments.shapes, ...startingComments.shapes];
    const ply = (setup.fullmoves - 1) * 2 + (state.pos.turn === "white" ? 0 : 1);
    let clocks = state.clocks = makeClocks(state.clocks, state.pos.turn, comments.clock);
    if (ply < 2 && metadata.timeControl)
      clocks = {
        white: metadata.timeControl.initial,
        black: metadata.timeControl.initial,
        ...clocks
      };
    const moveNode = {
      path,
      ply,
      move: move3,
      san,
      uci: makeUci(move3),
      fen: makeFen(state.pos.toSetup()),
      turn: state.pos.turn,
      check: state.pos.isCheck(),
      comments: comments.texts,
      startingComments: startingComments.texts,
      nags: (_c = node.nags) !== null && _c !== void 0 ? _c : [],
      shapes,
      clocks,
      emt: comments.emt
    };
    return moveNode;
  });
  var makeClocks = (prev, turn, clk) => turn === "white" ? { ...prev, black: clk } : { ...prev, white: clk };
  function makePlayers(headers, metadata) {
    const get = (color, field) => {
      const raw = headers.get(`${color}${field}`);
      return raw === "?" || raw === "" ? void 0 : raw;
    };
    const makePlayer = (color) => {
      var _a;
      const name = get(color, "");
      return {
        name,
        title: get(color, "title"),
        rating: Number.parseInt((_a = get(color, "elo")) !== null && _a !== void 0 ? _a : "") || void 0,
        isLichessUser: metadata.isLichess && !!(name === null || name === void 0 ? void 0 : name.match(/^[a-z0-9][a-z0-9_-]{0,28}[a-z0-9]$/i))
      };
    };
    return {
      white: makePlayer("white"),
      black: makePlayer("black")
    };
  }
  function makeMetadata(headers, lichess) {
    var _a;
    var _b, _c, _d;
    const site = (_d = (_c = (_b = headers.get("chapterurl")) !== null && _b !== void 0 ? _b : headers.get("gameurl")) !== null && _c !== void 0 ? _c : headers.get("source")) !== null && _d !== void 0 ? _d : headers.get("site");
    const tcs = (_a = headers.get("timecontrol")) === null || _a === void 0 ? void 0 : _a.split("+").map((x) => Number.parseInt(x));
    const timeControl = tcs && tcs[0] ? {
      initial: tcs[0],
      increment: tcs[1] || 0
    } : void 0;
    const orientation = headers.get("orientation");
    return {
      externalLink: site && site.match(/^https?:\/\//) ? site : void 0,
      isLichess: !!(lichess && (site === null || site === void 0 ? void 0 : site.startsWith(lichess))),
      timeControl,
      orientation: orientation === "white" || orientation === "black" ? orientation : void 0,
      result: headers.get("result")
    };
  }

  // node_modules/@lichess-org/pgn-viewer/dist/translation.js
  var defaultTranslator = (key) => defaultTranslations[key];
  function translate2(custom) {
    return (key, ...args) => {
      var _a;
      const translated = (_a = custom && custom(key)) !== null && _a !== void 0 ? _a : defaultTranslator(key);
      return interpolate(translated !== null && translated !== void 0 ? translated : key, args);
    };
  }
  var interpolate = (str, args) => {
    let result = str;
    args.forEach((arg, index) => {
      result = result.replace(`%${index + 1}$s`, arg);
      result = result.replace("%s", arg);
    });
    return result;
  };
  var defaultTranslations = {
    flipTheBoard: "Flip the board",
    analysisBoard: "Analysis board",
    practiceWithComputer: "Practice with computer",
    getPgn: "Get PGN",
    download: "Download",
    viewOnLichess: "View on Lichess",
    viewOnSite: "View on site",
    menu: "Menu",
    "aria.first": "Go to first move",
    "aria.prev": "Go to previous move",
    "aria.next": "Go to next move",
    "aria.last": "Go to last move",
    "aria.gameMoves": "Game moves",
    "aria.gameResult": "Game result",
    "aria.variation": "Variation",
    "aria.navigationControls": "Game navigation controls",
    "aria.viewProfileOnLichess": "View %s's profile on Lichess",
    "aria.chessGameBetween": "Chess game between %1$s as white and %2$s as black. %3$s",
    "aria.gameInProgress": "Game in progress",
    "aria.whiteWins": "White wins",
    "aria.blackWins": "Black wins",
    "aria.draw": "Draw",
    "aria.unknownPlayer": "Unknown player",
    "aria.rated": "rated %s",
    "aria.move": "Move %1$s, %2$s, %3$s",
    "aria.white": "white",
    "aria.black": "black",
    "aria.remaining": "%s remaining",
    "aria.linkOpensInNewTab": "%s, link, opens in new tab",
    "aria.accessibleChessboard": "Accessible chessboard",
    "aria.piece.king": "king",
    "aria.piece.queen": "queen",
    "aria.piece.rook": "rook",
    "aria.piece.bishop": "bishop",
    "aria.piece.knight": "knight",
    "aria.piece.pawn": "pawn",
    "aria.empty": "empty",
    "san.takes": "takes",
    "san.check": "check",
    "san.checkmate": "checkmate",
    "san.promotesTo": "promotes to",
    "san.droppedOn": "dropped on",
    "san.longCastling": "long castling",
    "san.shortCastling": "short castling"
  };

  // node_modules/@lichess-org/chessground/dist/glyph.js
  var glyphStacktoPx = (maxGlyphs, stack) => ({
    x: 71 - stack % maxGlyphs * 28,
    y: -12
  });
  var makeComposeGlyph = (maxGlyphs) => (fill, path) => (stackedNumber) => {
    const { x, y } = glyphStacktoPx(maxGlyphs, stackedNumber);
    return `<defs><filter id="a"><feDropShadow dx="4" dy="7" flood-opacity=".5" stdDeviation="5"/></filter></defs><g transform="matrix(.4 0 0 .4 ${x} ${y})"><circle cx="50" cy="50" r="50" fill="${fill}" filter="url(#a)"/>${path}</g>`;
  };
  var glyphToSvg = (maxGlyphs) => {
    const composeGlyph = makeComposeGlyph(maxGlyphs);
    const whiteIsWinning = composeGlyph("#bbb", '<path fill="none" stroke="#fff" stroke-width="7" d="M29 27v46M6 50h46m8 0h36"/>');
    const blackIsWinning = composeGlyph("#333", '<path fill="none" stroke="#fff" stroke-width="8" d="M71 27v46m23-23H48m-8 0H4"/>');
    return {
      // Inaccuracy
      "?!": composeGlyph("#56b4e9", '<path fill="#fff" d="M37.734 21.947c-3.714 0-7.128.464-10.242 1.393-3.113.928-6.009 2.13-8.685 3.605l4.343 8.766c2.35-1.202 4.644-2.157 6.883-2.867a22.366 22.366 0 0 1 6.799-1.065c2.294 0 4.07.464 5.326 1.393 1.311.874 1.967 2.186 1.967 3.933 0 1.748-.546 3.277-1.639 4.588-1.038 1.257-2.786 2.758-5.244 4.506-2.786 2.021-4.751 3.961-5.898 5.819-1.147 1.857-1.721 4.15-1.721 6.88v2.952h10.568v-2.377c0-1.147.137-2.103.41-2.868.328-.764.93-1.557 1.803-2.376.874-.82 2.104-1.803 3.688-2.95 2.13-1.584 3.906-3.058 5.326-4.424 1.42-1.42 2.485-2.95 3.195-4.59.71-1.638 1.065-3.576 1.065-5.816 0-4.206-1.584-7.675-4.752-10.406-3.114-2.731-7.51-4.096-13.192-4.096zm24.745.819 2.048 39.084h9.75l2.047-39.084zM35.357 68.73c-1.966 0-3.632.52-4.998 1.557-1.365.983-2.047 2.732-2.047 5.244 0 2.404.682 4.152 2.047 5.244 1.366 1.038 3.032 1.557 4.998 1.557 1.912 0 3.55-.519 4.916-1.557 1.366-1.092 2.05-2.84 2.05-5.244 0-2.512-.684-4.26-2.05-5.244-1.365-1.038-3.004-1.557-4.916-1.557zm34.004 0c-1.966 0-3.632.52-4.998 1.557-1.365.983-2.049 2.732-2.049 5.244 0 2.404.684 4.152 2.05 5.244 1.365 1.038 3.03 1.557 4.997 1.557 1.912 0 3.55-.519 4.916-1.557 1.366-1.092 2.047-2.84 2.047-5.244 0-2.512-.681-4.26-2.047-5.244-1.365-1.038-3.004-1.557-4.916-1.557z"/>'),
      // Mistake
      "?": composeGlyph("#e69f00", '<path fill="#fff" d="M40.436 60.851q0-4.66 1.957-7.83 1.958-3.17 6.712-6.619 4.195-2.983 5.967-5.127 1.864-2.237 1.864-5.22 0-2.983-2.237-4.475-2.144-1.585-6.06-1.585-3.915 0-7.737 1.212t-7.83 3.263l-4.941-9.975q4.568-2.517 9.881-4.101 5.314-1.585 11.653-1.585 9.695 0 15.008 4.661 5.407 4.661 5.407 11.839 0 3.822-1.212 6.619-1.212 2.796-3.635 5.22-2.424 2.33-6.06 5.034-2.703 1.958-4.195 3.356-1.491 1.398-2.05 2.703-.467 1.305-.467 3.263v2.703H40.436zm-1.492 18.924q0-4.288 2.33-5.966 2.331-1.771 5.687-1.771 3.263 0 5.594 1.771 2.33 1.678 2.33 5.966 0 4.102-2.33 5.966-2.331 1.772-5.594 1.772-3.356 0-5.686-1.772-2.33-1.864-2.33-5.966z"/>'),
      // Blunder
      "??": composeGlyph("#df5353", '<path fill="#fff" d="M31.8 22.22c-3.675 0-7.052.46-10.132 1.38-3.08.918-5.945 2.106-8.593 3.565l4.298 8.674c2.323-1.189 4.592-2.136 6.808-2.838a22.138 22.138 0 0 1 6.728-1.053c2.27 0 4.025.46 5.268 1.378 1.297.865 1.946 2.16 1.946 3.89s-.541 3.242-1.622 4.539c-1.027 1.243-2.756 2.73-5.188 4.458-2.756 2-4.7 3.918-5.836 5.755-1.134 1.837-1.702 4.107-1.702 6.808v2.92h10.457v-2.35c0-1.135.135-2.082.406-2.839.324-.756.918-1.54 1.783-2.35.864-.81 2.079-1.784 3.646-2.918 2.107-1.568 3.863-3.026 5.268-4.376 1.405-1.405 2.46-2.92 3.162-4.541.703-1.621 1.054-3.54 1.054-5.755 0-4.161-1.568-7.592-4.702-10.294-3.08-2.702-7.43-4.052-13.05-4.052zm38.664 0c-3.675 0-7.053.46-10.133 1.38-3.08.918-5.944 2.106-8.591 3.565l4.295 8.674c2.324-1.189 4.593-2.136 6.808-2.838a22.138 22.138 0 0 1 6.728-1.053c2.27 0 4.026.46 5.269 1.378 1.297.865 1.946 2.16 1.946 3.89s-.54 3.242-1.62 4.539c-1.027 1.243-2.757 2.73-5.189 4.458-2.756 2-4.7 3.918-5.835 5.755-1.135 1.837-1.703 4.107-1.703 6.808v2.92h10.457v-2.35c0-1.135.134-2.082.404-2.839.324-.756.918-1.54 1.783-2.35.865-.81 2.081-1.784 3.648-2.918 2.108-1.568 3.864-3.026 5.269-4.376 1.405-1.405 2.46-2.92 3.162-4.541.702-1.621 1.053-3.54 1.053-5.755 0-4.161-1.567-7.592-4.702-10.294-3.08-2.702-7.43-4.052-13.05-4.052zM29.449 68.504c-1.945 0-3.593.513-4.944 1.54-1.351.973-2.027 2.703-2.027 5.188 0 2.378.676 4.108 2.027 5.188 1.35 1.027 3 1.54 4.944 1.54 1.892 0 3.512-.513 4.863-1.54 1.35-1.08 2.026-2.81 2.026-5.188 0-2.485-.675-4.215-2.026-5.188-1.351-1.027-2.971-1.54-4.863-1.54zm38.663 0c-1.945 0-3.592.513-4.943 1.54-1.35.973-2.026 2.703-2.026 5.188 0 2.378.675 4.108 2.026 5.188 1.351 1.027 2.998 1.54 4.943 1.54 1.891 0 3.513-.513 4.864-1.54 1.351-1.08 2.027-2.81 2.027-5.188 0-2.485-.676-4.215-2.027-5.188-1.35-1.027-2.973-1.54-4.864-1.54z"/>'),
      // Interesting move
      "!?": composeGlyph("#ea45d8", '<path fill="#fff" d="M60.823 58.9q0-4.098 1.72-6.883 1.721-2.786 5.9-5.818 3.687-2.622 5.243-4.506 1.64-1.966 1.64-4.588t-1.967-3.933q-1.885-1.393-5.326-1.393t-6.8 1.065q-3.36 1.065-6.883 2.868l-4.343-8.767q4.015-2.212 8.685-3.605 4.67-1.393 10.242-1.393 8.521 0 13.192 4.097 4.752 4.096 4.752 10.405 0 3.36-1.065 5.818-1.066 2.458-3.196 4.588-2.13 2.048-5.326 4.424-2.376 1.72-3.687 2.95-1.31 1.229-1.802 2.376-.41 1.147-.41 2.868v2.376h-10.57zm-1.311 16.632q0-3.77 2.048-5.244 2.049-1.557 4.998-1.557 2.868 0 4.916 1.557 2.049 1.475 2.049 5.244 0 3.605-2.049 5.244-2.048 1.556-4.916 1.556-2.95 0-4.998-1.556-2.048-1.64-2.048-5.244zM36.967 61.849h-9.75l-2.049-39.083h13.847zM25.004 75.532q0-3.77 2.049-5.244 2.048-1.557 4.998-1.557 2.867 0 4.916 1.557 2.048 1.475 2.048 5.244 0 3.605-2.048 5.244-2.049 1.556-4.916 1.556-2.95 0-4.998-1.556-2.049-1.64-2.049-5.244z" vector-effect="non-scaling-stroke"/>'),
      // Good move
      "!": composeGlyph("#22ac38", '<path fill="#fff" d="M54.967 62.349h-9.75l-2.049-39.083h13.847zM43.004 76.032q0-3.77 2.049-5.244 2.048-1.557 4.998-1.557 2.867 0 4.916 1.557 2.048 1.475 2.048 5.244 0 3.605-2.048 5.244-2.049 1.556-4.916 1.556-2.95 0-4.998-1.556-2.049-1.64-2.049-5.244z" vector-effect="non-scaling-stroke"/>'),
      // Brilliant move
      "!!": composeGlyph("#168226", '<path fill="#fff" d="M71.967 62.349h-9.75l-2.049-39.083h13.847zM60.004 76.032q0-3.77 2.049-5.244 2.048-1.557 4.998-1.557 2.867 0 4.916 1.557 2.048 1.475 2.048 5.244 0 3.605-2.048 5.244-2.049 1.556-4.916 1.556-2.95 0-4.998-1.556-2.049-1.64-2.049-5.244zM37.967 62.349h-9.75l-2.049-39.083h13.847zM26.004 76.032q0-3.77 2.049-5.244 2.048-1.557 4.998-1.557 2.867 0 4.916 1.557 2.048 1.475 2.048 5.244 0 3.605-2.048 5.244-2.049 1.556-4.916 1.556-2.95 0-4.998-1.556-2.049-1.64-2.049-5.244z" vector-effect="non-scaling-stroke"/>'),
      // Correct move in a puzzle
      "\u2713": composeGlyph("#22ac38", '<path fill="#fff" d="M87 32.8q0 2-1.4 3.2L51 70.6 44.6 77q-1.7 1.3-3.4 1.3-1.8 0-3.1-1.3L14.3 53.3Q13 52 13 50q0-2 1.3-3.2l6.4-6.5Q22.4 39 24 39q1.9 0 3.2 1.3l14 14L72.7 23q1.3-1.3 3.2-1.3 1.6 0 3.3 1.3l6.4 6.5q1.3 1.4 1.3 3.4z"/>'),
      // Incorrect move in a puzzle
      "\u2717": composeGlyph("#df5353", '<path fill="#fff" d="M79.4 68q0 1.8-1.4 3.2l-6.7 6.7q-1.4 1.4-3.5 1.4-1.9 0-3.3-1.4L50 63.4 35.5 78q-1.4 1.4-3.3 1.4-2 0-3.5-1.4L22 71.2q-1.4-1.4-1.4-3.3 0-1.7 1.4-3.5L36.5 50 22 35.4Q20.6 34 20.6 32q0-1.7 1.4-3.5l6.7-6.5q1.2-1.4 3.5-1.4 2 0 3.3 1.4L50 36.6 64.5 22q1.2-1.4 3.3-1.4 2.3 0 3.5 1.4l6.7 6.5q1.4 1.8 1.4 3.5 0 2-1.4 3.3L63.5 49.9 78 64.4q1.4 1.8 1.4 3.5z"/>'),
      // 1st repetition when a game ends in 3 or 5fold repetition
      "\u2460": composeGlyph("#6e7781", `<defs><marker id="b" markerHeight="2.286" markerWidth="1.226" orient="auto" preserveAspectRatio="xMidYMid" refX=".613" refY="1.143" viewBox="0 0 1.226 2.286"><path fill="#fff" stroke="#fff" stroke-linejoin="round" stroke-width=".068" d="M60.547 143.301c.08-1.166.131-1.428.291-1.515.103-.056.283.033.61.301.291.24 1.062.949 1.886 1.735.608.58.868.82 1.058.978.099.082.236.207.305.278.207.212.428.574.495.81l.029.098-.063.091c-.211.306-1.015 1.106-2.592 2.578-1.122 1.046-1.511 1.353-1.719 1.354-.24 0-.299-.25-.36-1.524-.027-.559-.027-.803-.005-2.615.022-1.689.031-2.087.065-2.569z" transform="matrix(.25424 0 0 .27515 -15.365 -38.999)"/></marker><marker id="c" markerHeight="1.016" markerWidth=".681" orient="auto" preserveAspectRatio="xMidYMid" refX=".34" refY=".508" viewBox="0 0 .681 1.016"><path fill="#fff" stroke="#fff" stroke-linejoin="round" stroke-width=".023" d="M.67.018C.01.01.671.01.011.013c.007.06.052.068.171.185A.592.592 0 0 1 .32.446c.023.068-.068.205-.162.3C.105.797.036.954.018 1l.648.004z"/></marker></defs><g stroke-linejoin="round" transform="translate(-98.385 -141.885)"><text xml:space="preserve" x="134.688" y="212.334" fill="#fff" stroke="#fff" stroke-width="4.622" font-family="Arial" font-size="56.9" font-weight="400" style="-inkscape-font-specification:'Arial,Normal';font-variant-ligatures:normal;font-variant-caps:normal;font-variant-numeric:normal;font-variant-east-asian:normal;text-align:start"><tspan x="134.688" y="212.334" style="-inkscape-font-specification:'Arial,Normal';font-variant-ligatures:normal;font-variant-caps:normal;font-variant-numeric:normal;font-variant-east-asian:normal">1</tspan></text><path fill="none" stroke="#fff" stroke-width="9.791" marker-end="url(#b)" marker-start="url(#c)" d="M138.401 228.14a37.605 37.605 0 0 1-27.27-41.37 37.605 37.605 0 0 1 37.414-32.489 37.605 37.605 0 0 1 37.137 32.804 37.605 37.605 0 0 1-27.62 41.139"/></g>`),
      // 2nd repetition when a game ends in 3 or 5fold repetition
      "\u2461": composeGlyph("#6e7781", `<defs><marker id="b" markerHeight="2.286" markerWidth="1.226" orient="auto" preserveAspectRatio="xMidYMid" refX=".613" refY="1.143" viewBox="0 0 1.226 2.286"><path fill="#fff" stroke="#fff" stroke-linejoin="round" stroke-width=".068" d="M60.547 143.301c.08-1.166.131-1.428.291-1.515.103-.056.283.033.61.301.291.24 1.062.949 1.886 1.735.608.58.868.82 1.058.978.099.082.236.207.305.278.207.212.428.574.495.81l.029.098-.063.091c-.211.306-1.015 1.106-2.592 2.578-1.122 1.046-1.511 1.353-1.719 1.354-.24 0-.299-.25-.36-1.524-.027-.559-.027-.803-.005-2.615.022-1.689.031-2.087.065-2.569z" transform="matrix(.25424 0 0 .27515 -15.365 -38.999)"/></marker><marker id="c" markerHeight="1.016" markerWidth=".681" orient="auto" preserveAspectRatio="xMidYMid" refX=".34" refY=".508" viewBox="0 0 .681 1.016"><path fill="#fff" stroke="#fff" stroke-linejoin="round" stroke-width=".023" d="M.67.018C.01.01.671.01.011.013c.007.06.052.068.171.185A.592.592 0 0 1 .32.446c.023.068-.068.205-.162.3C.105.797.036.954.018 1l.648.004z"/></marker></defs><g stroke="#fff" stroke-linejoin="round"><text xml:space="preserve" x="133.23" y="212.334" fill="#fff" stroke-width="4.622" font-family="Arial" font-size="56.9" font-weight="400" style="-inkscape-font-specification:'Arial,Normal';font-variant-ligatures:normal;font-variant-caps:normal;font-variant-numeric:normal;font-variant-east-asian:normal;text-align:start" transform="translate(-98.385 -141.885)"><tspan x="133.23" y="212.334" style="-inkscape-font-specification:'Arial,Normal';font-variant-ligatures:normal;font-variant-caps:normal;font-variant-numeric:normal;font-variant-east-asian:normal">2</tspan></text><path fill="none" stroke-width="9.791" marker-end="url(#b)" marker-start="url(#c)" d="M184.254 203.178a37.605 37.605 0 0 1-35.545 26.31 37.605 37.605 0 0 1-35.993-25.694" transform="translate(-98.385 -141.885)"/><path fill="none" stroke-width="9.791" marker-end="url(#b)" marker-start="url(#c)" d="M111.104 186.968a37.605 37.605 0 0 1 36.82-32.684 37.605 37.605 0 0 1 37.611 31.77" transform="translate(-98.385 -141.885)"/></g>`),
      // 3rd repetition when a game ends in 3 or 5fold repetition
      "\u2462": composeGlyph("#6e7781", `<defs><marker id="b" markerHeight="2.286" markerWidth="1.226" orient="auto" preserveAspectRatio="xMidYMid" refX=".613" refY="1.143" viewBox="0 0 1.226 2.286"><path fill="#fff" stroke="#fff" stroke-linejoin="round" stroke-width=".068" d="M60.547 143.301c.08-1.166.131-1.428.291-1.515.103-.056.283.033.61.301.291.24 1.062.949 1.886 1.735.608.58.868.82 1.058.978.099.082.236.207.305.278.207.212.428.574.495.81l.029.098-.063.091c-.211.306-1.015 1.106-2.592 2.578-1.122 1.046-1.511 1.353-1.719 1.354-.24 0-.299-.25-.36-1.524-.027-.559-.027-.803-.005-2.615.022-1.689.031-2.087.065-2.569z" transform="matrix(.25424 0 0 .27515 -15.365 -38.999)"/></marker><marker id="c" markerHeight="1.016" markerWidth=".681" orient="auto" preserveAspectRatio="xMidYMid" refX=".34" refY=".508" viewBox="0 0 .681 1.016"><path fill="#fff" stroke="#fff" stroke-linejoin="round" stroke-width=".023" d="M.67.018C.01.01.671.01.011.013c.007.06.052.068.171.185A.592.592 0 0 1 .32.446c.023.068-.068.205-.162.3C.105.797.036.954.018 1l.648.004z"/></marker></defs><g stroke="#fff" stroke-linejoin="round"><text xml:space="preserve" x="132.66" y="211.973" fill="#fff" stroke-width="4.622" font-family="Arial" font-size="56.9" font-weight="400" style="-inkscape-font-specification:'Arial,Normal';font-variant-ligatures:normal;font-variant-caps:normal;font-variant-numeric:normal;font-variant-east-asian:normal;text-align:start" transform="translate(-98.385 -141.885)"><tspan x="132.66" y="211.973" style="-inkscape-font-specification:'Arial,Normal';font-variant-ligatures:normal;font-variant-caps:normal;font-variant-numeric:normal;font-variant-east-asian:normal">3</tspan></text><path fill="none" stroke-width="9.791" marker-end="url(#b)" marker-start="url(#c)" d="M113.523 205.982a37.605 37.605 0 0 1 1.385-31.225 37.605 37.605 0 0 1 24.512-19.392" transform="translate(-98.385 -141.885)"/><path fill="none" stroke-width="9.791" marker-end="url(#b)" marker-start="url(#c)" d="M173.971 219.444a37.605 37.605 0 0 1-50.362.73" transform="translate(-98.385 -141.885)"/><path fill="none" stroke-width="9.791" marker-end="url(#b)" marker-start="url(#c)" d="M155.897 155.039a37.605 37.605 0 0 1 25.473 18.788 37.605 37.605 0 0 1 2.104 31.582" transform="translate(-98.385 -141.885)"/></g>`),
      // 4th repetition when a game ends in 3 or 5fold repetition
      "\u2463": composeGlyph("#6e7781", `<defs><marker id="b" markerHeight="2.286" markerWidth="1.226" orient="auto" preserveAspectRatio="xMidYMid" refX=".613" refY="1.143" viewBox="0 0 1.226 2.286"><path fill="#fff" stroke="#fff" stroke-linejoin="round" stroke-width=".068" d="M60.547 143.301c.08-1.166.131-1.428.291-1.515.103-.056.283.033.61.301.291.24 1.062.949 1.886 1.735.608.58.868.82 1.058.978.099.082.236.207.305.278.207.212.428.574.495.81l.029.098-.063.091c-.211.306-1.015 1.106-2.592 2.578-1.122 1.046-1.511 1.353-1.719 1.354-.24 0-.299-.25-.36-1.524-.027-.559-.027-.803-.005-2.615.022-1.689.031-2.087.065-2.569z" transform="matrix(.25424 0 0 .27515 -15.365 -38.999)"/></marker><marker id="c" markerHeight="1.016" markerWidth=".681" orient="auto" preserveAspectRatio="xMidYMid" refX=".34" refY=".508" viewBox="0 0 .681 1.016"><path fill="#fff" stroke="#fff" stroke-linejoin="round" stroke-width=".023" d="M.67.018C.01.01.671.01.011.013c.007.06.052.068.171.185A.592.592 0 0 1 .32.446c.023.068-.068.205-.162.3C.105.797.036.954.018 1l.648.004z"/></marker></defs><g stroke="#fff" stroke-linejoin="round"><text xml:space="preserve" x="133.577" y="212.251" fill="#fff" stroke-width="4.622" font-family="Arial" font-size="56.9" font-weight="400" style="-inkscape-font-specification:'Arial,Normal';font-variant-ligatures:normal;font-variant-caps:normal;font-variant-numeric:normal;font-variant-east-asian:normal;text-align:start" transform="translate(-98.385 -141.885)"><tspan x="133.577" y="212.251" style="-inkscape-font-specification:'Arial,Normal';font-variant-ligatures:normal;font-variant-caps:normal;font-variant-numeric:normal;font-variant-east-asian:normal">4</tspan></text><path fill="none" stroke-width="9.791" marker-end="url(#b)" marker-start="url(#c)" d="M116.892 212.435a37.605 37.605 0 0 1-1.568-38.467" transform="translate(-98.385 -141.885)"/><path fill="none" stroke-width="9.791" marker-end="url(#b)" marker-start="url(#c)" d="M126.122 161.58a37.605 37.605 0 0 1 41.57-1.964" transform="translate(-98.385 -141.885)"/><path fill="none" stroke-width="9.791" marker-end="url(#b)" marker-start="url(#c)" d="M179.944 171.436a37.605 37.605 0 0 1 2.054 37.31" transform="translate(-98.385 -141.885)"/><path fill="none" stroke-width="9.791" marker-end="url(#b)" marker-start="url(#c)" d="M169.252 223.17a37.605 37.605 0 0 1-41.083.424" transform="translate(-98.385 -141.885)"/></g>`),
      // 5th repetition when a game ends in 3 or 5fold repetition
      "\u2464": composeGlyph("#6e7781", `<defs><marker id="b" markerHeight="2.286" markerWidth="1.226" orient="auto" preserveAspectRatio="xMidYMid" refX=".613" refY="1.143" viewBox="0 0 1.226 2.286"><path fill="#fff" stroke="#fff" stroke-linejoin="round" stroke-width=".068" d="M60.547 143.301c.08-1.166.131-1.428.291-1.515.103-.056.283.033.61.301.291.24 1.062.949 1.886 1.735.608.58.868.82 1.058.978.099.082.236.207.305.278.207.212.428.574.495.81l.029.098-.063.091c-.211.306-1.015 1.106-2.592 2.578-1.122 1.046-1.511 1.353-1.719 1.354-.24 0-.299-.25-.36-1.524-.027-.559-.027-.803-.005-2.615.022-1.689.031-2.087.065-2.569z" transform="matrix(.25424 0 0 .27515 -15.365 -38.999)"/></marker><marker id="c" markerHeight="1.016" markerWidth=".681" orient="auto" preserveAspectRatio="xMidYMid" refX=".34" refY=".508" viewBox="0 0 .681 1.016"><path fill="#fff" stroke="#fff" stroke-linejoin="round" stroke-width=".023" d="M.67.018C.01.01.671.01.011.013c.007.06.052.068.171.185A.592.592 0 0 1 .32.446c.023.068-.068.205-.162.3C.105.797.036.954.018 1l.648.004z"/></marker></defs><g stroke="#fff" stroke-linejoin="round"><text xml:space="preserve" x="132.521" y="211.625" fill="#fff" stroke-width="4.622" font-family="Arial" font-size="56.9" font-weight="400" style="-inkscape-font-specification:'Arial,Normal';font-variant-ligatures:normal;font-variant-caps:normal;font-variant-numeric:normal;font-variant-east-asian:normal;text-align:start" transform="translate(-98.385 -141.885)"><tspan x="132.521" y="211.625" style="-inkscape-font-specification:'Arial,Normal';font-variant-ligatures:normal;font-variant-caps:normal;font-variant-numeric:normal;font-variant-east-asian:normal">5</tspan></text><path fill="none" stroke-width="9.791" marker-end="url(#b)" marker-start="url(#c)" d="M156.895 155.256a37.605 37.605 0 0 1 24.718 19.021" transform="translate(-98.385 -141.885)"/><path fill="none" stroke-width="9.791" marker-end="url(#b)" marker-start="url(#c)" d="M185.859 188.747a37.605 37.605 0 0 1-8.564 27.187" transform="translate(-98.385 -141.885)"/><path fill="none" stroke-width="9.791" marker-end="url(#b)" marker-start="url(#c)" d="M166.31 224.943a37.605 37.605 0 0 1-34.413.74" transform="translate(-98.385 -141.885)"/><path fill="none" stroke-width="9.791" marker-end="url(#b)" marker-start="url(#c)" d="M121.307 217.979a37.605 37.605 0 0 1-10.525-26.443" transform="translate(-98.385 -141.885)"/><path fill="none" stroke-width="9.791" marker-end="url(#b)" marker-start="url(#c)" d="M114.093 176.455a37.605 37.605 0 0 1 23.563-20.611" transform="translate(-98.385 -141.885)"/></g>`),
      // Only move
      "\u25A1": composeGlyph("#a04048", '<path stroke="#fff" stroke-width="7" fill="none" d="M30,30 H70 V70 H30 z"/>'),
      // Zugzwang
      "\u2A00": composeGlyph("#9171f2", '<circle stroke="#fff" stroke-width="7" fill="none" cx="50" cy="50" r="45"/><circle stroke="#fff" stroke-width="7" fill="none" cx="50" cy="50" r="4"/>'),
      // Equal position
      "=": composeGlyph("#82c2ef", '<path stroke="#fff" stroke-width="7" fill="none" d="M 27,40 h 46 M 27,60 h 46"/>'),
      // Unclear position
      "\u221E": composeGlyph("#f5918f", '<path stroke="#fff" stroke-width="7" fill="none" d="M 40,40 A 14.14 14.14 0 1 0 40,60 L 60,40 A 14.14 14.14 0 1 1 60,60 L 40,40"/>'),
      // White is slightly better
      "\u2A72": composeGlyph("#999", '<path fill="none" stroke="#fff" stroke-width="7" d="M50 51V5M27 28h46M27 64h46M27 78h46"/>'),
      // Black is slightly better
      "\u2A71": composeGlyph("#555", '<path fill="none" stroke="#fff" stroke-width="7" d="M50 49v46M27 72h46M27 36h46M27 22h46"/>'),
      // White is better
      "\xB1": composeGlyph("#aaa", '<path fill="none" stroke="#fff" stroke-width="7" d="M50 59V13M27 36h46M27 72h46"/>'),
      // Black is better
      "\u2213": composeGlyph("#444", '<path fill="none" stroke="#fff" stroke-width="7" d="M50 41v46M27 64h46M27 28h46"/>'),
      // White is winning
      "+\u2212": whiteIsWinning,
      "+-": whiteIsWinning,
      // Black is winning
      "\u2212+": blackIsWinning,
      "-+": blackIsWinning,
      // Novelty
      N: composeGlyph("#90c290", '<path fill="#fff" d="M21.7 85.7V14.3h10.4l38.1 59.1h.4q-.1-1.6-.25-4.8-.15-3.2-.3-7t-.15-7V14.3h8.4v71.4H67.8L29.6 26.4h-.4q.3 3.5.55 8.7.25 5.2.25 10.7v39.9h-8.3"/>'),
      // Development
      "\u2191\u2191": composeGlyph("#c87e9d", '<path fill="#fff" d="M32 29.2q-6.6 3.5-14.8 7.3v-4.4q9.3-8 13.7-16.7h2.2q4.4 8.7 13.7 16.7v4.4q-8.2-3.8-14.8-7.3v55.4m36-55.4q-6.6 3.5-14.8 7.3v-4.4q9.3-8 13.7-16.7h2.2q4.4 8.7 13.7 16.7v4.4q-8.2-3.8-14.8-7.3v55.4"/><path fill="none" stroke="#fff" stroke-width="7" d="M32 29.2v55.4m36-55.4v55.4"/>'),
      // Initiative
      "\u2191": composeGlyph("#2660a4", '<path fill="#fff" d="M50 29.2q-6.6 3.5-14.8 7.3v-4.4q9.3-8 13.7-16.7h2.2q4.4 8.7 13.7 16.7v4.4q-8.2-3.8-14.8-7.3"/><path fill="none" stroke="#fff" stroke-width="7" d="M50 29.2v55.4"/>'),
      // Attack
      "\u2192": composeGlyph("#fb0e3d", '<path fill="#fff" d="M70.8 50q-3.5 6.6-7.3 14.8h4.4q8-9.3 16.7-13.7v-2.2q-8.7-4.4-16.7-13.7h-4.4q3.8 8.2 7.3 14.8"/><path fill="none" stroke="#fff" stroke-width="7" d="M15.4 50h55.4"/>'),
      // Counterplay
      "\u21C6": composeGlyph("#ff784f", '<path fill="#fff" d="M32.1 48.4q-8-9.3-16.7-14.8 8.7-5.5 16.7-14.8h4.4q-3.8 8.2-7.3 14.8 3.5 6.6 7.3 14.8h-4.4m38.7 18q-3.5-6.6-7.3-14.8h4.4q8 9.3 16.7 13.7v2.2q-8.7 4.4-16.7 13.7h-4.4q3.8-8.2 7.3-14.8"/><path fill="none" stroke="#fff" stroke-width="7" d="M29.2 33.6H80M20 66.4h50.8"/>'),
      // Time trouble
      "\u2295": composeGlyph("#c2095a", '<circle cx="50" cy="50" r="25" fill="none" stroke="#fff" stroke-width="7"/><path fill="none" stroke="#fff" stroke-width="7" d="M50 25v50M25 50h50"/>'),
      // With compensation
      "=\u221E": composeGlyph("#180aae", '<path fill="none" stroke="#fff" stroke-width="7" d="M10 42h36M10 58h36m24-15.05a10 10 0 1 0 0 14.1l5-14.1a10 10 0 1 1 0 14.1l-5-14.1"/>'),
      // With the idea
      "\u2206": composeGlyph("#c8c831", '<path fill="#fff" d="M22.95 85.7v-5.5l22.5-65.9h9l22.6 66v5.4h-54.1m9.6-7.9h34.6l-12.5-37.2q-3.3-9.9-4.8-16.5-1.3 4.9-2.4 8.9-1.1 4-2.2 7.2l-12.7 37.6"/>')
    };
  };

  // node_modules/@lichess-org/pgn-viewer/dist/view/glyph.js
  var renderNag = (nag) => {
    const glyph = glyphs[nag];
    return glyph ? h("nag", { attrs: { title: glyph.name } }, glyph.symbol) : void 0;
  };
  var repetitionGlyphs = {
    1: { symbol: "\u2460", name: "First occurrence" },
    2: { symbol: "\u2461", name: "Second occurrence" },
    3: { symbol: "\u2462", name: "Third occurrence" },
    4: { symbol: "\u2463", name: "Fourth occurrence" },
    5: { symbol: "\u2464", name: "Fifth occurrence" }
  };
  var renderRepetition = (repetition) => {
    const glyph = repetition ? repetitionGlyphs[repetition] : void 0;
    return glyph ? h("nag", { class: { repetition: true }, attrs: { title: glyph.name } }, glyph.symbol) : void 0;
  };
  var glyphs = {
    1: {
      symbol: "!",
      name: "Good move"
    },
    2: {
      symbol: "?",
      name: "Mistake"
    },
    3: {
      symbol: "!!",
      name: "Brilliant move"
    },
    4: {
      symbol: "??",
      name: "Blunder"
    },
    5: {
      symbol: "!?",
      name: "Interesting move"
    },
    6: {
      symbol: "?!",
      name: "Dubious move"
    },
    7: {
      symbol: "\u25A1",
      name: "Only move"
    },
    22: {
      symbol: "\u2A00",
      name: "Zugzwang"
    },
    10: {
      symbol: "=",
      name: "Equal position"
    },
    13: {
      symbol: "\u221E",
      name: "Unclear position"
    },
    14: {
      symbol: "\u2A72",
      name: "White is slightly better"
    },
    15: {
      symbol: "\u2A71",
      name: "Black is slightly better"
    },
    16: {
      symbol: "\xB1",
      name: "White is better"
    },
    17: {
      symbol: "\u2213",
      name: "Black is better"
    },
    18: {
      symbol: "+\u2212",
      name: "White is winning"
    },
    19: {
      symbol: "-+",
      name: "Black is winning"
    },
    146: {
      symbol: "N",
      name: "Novelty"
    },
    32: {
      symbol: "\u2191\u2191",
      name: "Development"
    },
    36: {
      symbol: "\u2191",
      name: "Initiative"
    },
    40: {
      symbol: "\u2192",
      name: "Attack"
    },
    132: {
      symbol: "\u21C6",
      name: "Counterplay"
    },
    138: {
      symbol: "\u2295",
      name: "Time trouble"
    },
    44: {
      symbol: "=\u221E",
      name: "With compensation"
    },
    140: {
      symbol: "\u2206",
      name: "With the idea"
    }
  };
  function annotationShapes(data, maxGlyphs, showRepetitions) {
    const { move: move3, nags, san, repetition } = data;
    const curGlyphs = [
      ...showRepetitions && repetition ? [repetitionGlyphs[repetition]] : [],
      ...nags.map((nag) => glyphs[nag])
    ].filter((glyph) => !!glyph).slice(0, maxGlyphs);
    if (!move3 || !san || !curGlyphs.length)
      return [];
    const destSquare = san.startsWith("O-O") ? squareRank(move3.to) === 0 ? san.startsWith("O-O-O") ? "c1" : "g1" : san.startsWith("O-O-O") ? "c8" : "g8" : makeSquare(move3.to);
    const toSvg = glyphToSvg(maxGlyphs);
    return curGlyphs.map((glyph, idx) => {
      const symbol = glyph.symbol;
      const prerendered = toSvg[symbol] ? toSvg[symbol](idx) : void 0;
      return {
        orig: destSquare,
        brush: prerendered ? "" : void 0,
        customSvg: prerendered ? { html: prerendered } : void 0,
        label: prerendered ? void 0 : { text: symbol, fill: "purple" }
        // keep some purple just to keep feedback forum on their toes
      };
    }).reverse();
  }

  // node_modules/@lichess-org/pgn-viewer/dist/pgnViewer.js
  var PgnViewer = class {
    constructor(opts, redraw) {
      var _a;
      this.opts = opts;
      this.redraw = redraw;
      this.flipped = false;
      this.pane = "board";
      this.autoScrollRequested = false;
      this.curNode = () => {
        var _a2;
        return (_a2 = this.game.nodeAt(this.path)) !== null && _a2 !== void 0 ? _a2 : this.game.moves;
      };
      this.curData = () => {
        var _a2;
        return (_a2 = this.game.dataAt(this.path)) !== null && _a2 !== void 0 ? _a2 : this.game.initial;
      };
      this.goTo = (to, focus = true) => {
        var _a2, _b;
        const path = to === "first" ? Path.root : to === "prev" ? this.path.init() : to === "next" ? (_b = (_a2 = this.game.nodeAt(this.path)) === null || _a2 === void 0 ? void 0 : _a2.children[0]) === null || _b === void 0 ? void 0 : _b.data.path : this.game.pathAtMainlinePly("last");
        this.toPath(path !== null && path !== void 0 ? path : this.path, focus);
      };
      this.canGoTo = (to) => to === "prev" || to === "first" ? !this.path.empty() : !!this.curNode().children[0];
      this.toPath = (path, focus = true) => {
        this.path = path;
        this.pane = "board";
        this.autoScrollRequested = true;
        this.redrawGround();
        this.redraw();
        if (focus)
          this.focus();
      };
      this.focus = () => {
        var _a2;
        return (_a2 = this.div) === null || _a2 === void 0 ? void 0 : _a2.focus();
      };
      this.toggleMenu = () => {
        this.pane = this.pane === "board" ? "menu" : "board";
        this.redraw();
        if (this.pane === "board") {
          setTimeout(() => {
            var _a2;
            return (_a2 = this.menuButton) === null || _a2 === void 0 ? void 0 : _a2.focus();
          }, 0);
        }
      };
      this.togglePgn = () => {
        this.pane = this.pane === "pgn" ? "board" : "pgn";
        this.redraw();
      };
      this.orientation = () => {
        var _a2;
        const base = (_a2 = this.opts.orientation) !== null && _a2 !== void 0 ? _a2 : "white";
        return this.flipped ? opposite2(base) : base;
      };
      this.flip = () => {
        this.flipped = !this.flipped;
        this.pane = "board";
        this.redrawGround();
        this.redraw();
      };
      this.cgState = () => {
        var _a2;
        const data = this.curData();
        const lastMove = isMoveData(data) ? uciToMove(data.uci) : (_a2 = this.opts.chessground) === null || _a2 === void 0 ? void 0 : _a2.lastMove;
        return {
          fen: data.fen,
          orientation: this.orientation(),
          check: data.check,
          lastMove,
          turnColor: data.turn
        };
      };
      this.analysisUrl = (forPractice) => {
        const mainlinePly = this.plyOnMainline();
        const onMainline = mainlinePly !== void 0;
        return this.game.metadata.isLichess && this.game.metadata.externalLink && onMainline && !forPractice ? this.game.metadata.externalLink + `#${mainlinePly}` : `https://lichess.org/analysis/${this.curData().fen.replace(" ", "_")}?color=${this.orientation()}`;
      };
      this.practiceUrl = () => `${this.analysisUrl(true)}#practice`;
      this.setGround = (cg) => {
        this.ground = cg;
        this.redrawGround();
      };
      this.redrawGround = () => this.withGround((g) => {
        g.set(this.cgState());
        const currentData = this.curData();
        g.setShapes(currentData.shapes.map((s) => ({
          orig: makeSquare(s.from),
          dest: makeSquare(s.to),
          brush: s.color
        })));
        g.setAutoShapes(this.opts.maxGlyphs > 0 && isMoveData(currentData) ? annotationShapes(currentData, this.opts.maxGlyphs, this.opts.showRepetitions) : []);
      });
      this.withGround = (f) => this.ground && f(this.ground);
      this.game = makeGame(opts.pgn, opts.lichess);
      opts.orientation = (_a = opts.orientation) !== null && _a !== void 0 ? _a : this.game.metadata.orientation;
      this.translate = translate2(opts.translate);
      this.path = this.game.pathAtMainlinePly(opts.initialPly);
    }
    plyOnMainline() {
      const data = this.curData();
      const ply = isMoveData(data) ? data.ply : 0;
      const onMainline = ply === 0 ? this.path.empty() : !!this.game.mainline[ply - 1] && this.game.mainline[ply - 1].path.equals(this.path);
      return onMainline ? ply : void 0;
    }
  };

  // node_modules/@lichess-org/chessground/dist/anim.js
  var anim = (mutation, state) => state.animation.enabled ? animate(mutation, state) : render(mutation, state);
  function render(mutation, state) {
    const result = mutation(state);
    state.dom.redraw();
    return result;
  }
  var makePiece2 = (key, piece) => ({
    key,
    pos: key2pos(key),
    piece
  });
  var closer = (piece, pieces) => pieces.sort((p1, p2) => distanceSq(piece.pos, p1.pos) - distanceSq(piece.pos, p2.pos))[0];
  function computePlan(prevPieces, current) {
    const anims = /* @__PURE__ */ new Map(), animedOrigs = [], fadings = /* @__PURE__ */ new Map(), missings = [], news = [], prePieces = /* @__PURE__ */ new Map();
    let curP, preP, vector;
    for (const [k, p] of prevPieces) {
      prePieces.set(k, makePiece2(k, p));
    }
    for (const key of allKeys) {
      curP = current.pieces.get(key);
      preP = prePieces.get(key);
      if (curP) {
        if (preP) {
          if (!samePiece(curP, preP.piece)) {
            missings.push(preP);
            news.push(makePiece2(key, curP));
          }
        } else
          news.push(makePiece2(key, curP));
      } else if (preP)
        missings.push(preP);
    }
    for (const newP of news) {
      preP = closer(newP, missings.filter((p) => samePiece(newP.piece, p.piece)));
      if (preP) {
        vector = [preP.pos[0] - newP.pos[0], preP.pos[1] - newP.pos[1]];
        anims.set(newP.key, vector.concat(vector));
        animedOrigs.push(preP.key);
      }
    }
    for (const p of missings) {
      if (!animedOrigs.includes(p.key))
        fadings.set(p.key, p.piece);
    }
    return {
      anims,
      fadings
    };
  }
  function step(state, now) {
    const cur = state.animation.current;
    if (cur === void 0) {
      if (!state.dom.destroyed)
        state.dom.redrawNow();
      return;
    }
    const rest = 1 - (now - cur.start) * cur.frequency;
    if (rest <= 0) {
      state.animation.current = void 0;
      state.dom.redrawNow();
    } else {
      const ease = easing(rest);
      for (const cfg of cur.plan.anims.values()) {
        cfg[2] = cfg[0] * ease;
        cfg[3] = cfg[1] * ease;
      }
      state.dom.redrawNow(true);
      requestAnimationFrame((now2 = performance.now()) => step(state, now2));
    }
  }
  function animate(mutation, state) {
    const prevPieces = new Map(state.pieces);
    const result = mutation(state);
    const plan = computePlan(prevPieces, state);
    if (plan.anims.size || plan.fadings.size) {
      const alreadyRunning = state.animation.current && state.animation.current.start;
      state.animation.current = {
        start: performance.now(),
        frequency: 1 / state.animation.duration,
        plan
      };
      if (!alreadyRunning)
        step(state, performance.now());
    } else {
      state.dom.redraw();
    }
    return result;
  }
  var easing = (t) => t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;

  // node_modules/@lichess-org/chessground/dist/premove.js
  var pawn = (ctx) => diff(ctx.orig.pos[0], ctx.dest.pos[0]) <= 1 && (diff(ctx.orig.pos[0], ctx.dest.pos[0]) === 1 ? ctx.dest.pos[1] === ctx.orig.pos[1] + (ctx.color === "white" ? 1 : -1) : pawnDirAdvance(...ctx.orig.pos, ...ctx.dest.pos, ctx.color === "white"));
  var knight = (ctx) => knightDir(...ctx.orig.pos, ...ctx.dest.pos);
  var bishop = (ctx) => bishopDir(...ctx.orig.pos, ...ctx.dest.pos);
  var rook = (ctx) => rookDir(...ctx.orig.pos, ...ctx.dest.pos);
  var queen = (ctx) => bishop(ctx) || rook(ctx);
  var king = (ctx) => kingDirNonCastling(...ctx.orig.pos, ...ctx.dest.pos) || ctx.orig.pos[1] === ctx.dest.pos[1] && ctx.orig.pos[1] === (ctx.color === "white" ? 0 : 7) && (ctx.orig.pos[0] === 4 && (ctx.dest.pos[0] === 2 && ctx.rookFilesFriendlies.includes(0) || ctx.dest.pos[0] === 6 && ctx.rookFilesFriendlies.includes(7)) || ctx.rookFilesFriendlies.includes(ctx.dest.pos[0]));
  var mobilityByRole = { pawn, knight, bishop, rook, queen, king };
  function premove(state, key) {
    const pieces = state.pieces;
    const piece = pieces.get(key);
    if (!piece || piece.color === state.turnColor)
      return [];
    const color = piece.color, friendlies = new Map([...pieces].filter(([_, p]) => p.color === color)), enemies = new Map([...pieces].filter(([_, p]) => p.color === opposite(color))), orig = { key, pos: key2pos(key) }, mobility = (ctx) => mobilityByRole[piece.role](ctx) && state.premovable.additionalPremoveRequirements(ctx), partialCtx = {
      orig,
      role: piece.role,
      allPieces: pieces,
      friendlies,
      enemies,
      color,
      rookFilesFriendlies: Array.from(pieces).filter(([k, p]) => k[1] === (color === "white" ? "1" : "8") && p.color === color && p.role === "rook").map(([k]) => key2pos(k)[0]),
      lastMove: state.lastMove
    };
    return allPosAndKey.filter((dest) => mobility({ ...partialCtx, dest })).map((pk) => pk.key);
  }

  // node_modules/@lichess-org/chessground/dist/board.js
  function callUserFunction(f, ...args) {
    if (f)
      setTimeout(() => f(...args), 1);
  }
  function toggleOrientation(state) {
    state.orientation = opposite(state.orientation);
    state.animation.current = state.draggable.current = state.selected = void 0;
  }
  function setPieces(state, pieces) {
    for (const [key, piece] of pieces) {
      if (piece)
        state.pieces.set(key, piece);
      else
        state.pieces.delete(key);
    }
  }
  function setCheck(state, color) {
    state.check = void 0;
    if (color === true)
      color = state.turnColor;
    if (color)
      for (const [k, p] of state.pieces) {
        if (p.role === "king" && p.color === color) {
          state.check = k;
        }
      }
  }
  function setPremove(state, orig, dest, meta) {
    unsetPredrop(state);
    state.premovable.current = [orig, dest];
    callUserFunction(state.premovable.events.set, orig, dest, meta);
  }
  function unsetPremove(state) {
    if (state.premovable.current) {
      state.premovable.current = void 0;
      callUserFunction(state.premovable.events.unset);
    }
  }
  function setPredrop(state, role, key) {
    unsetPremove(state);
    state.predroppable.current = { role, key };
    callUserFunction(state.predroppable.events.set, role, key);
  }
  function unsetPredrop(state) {
    const pd = state.predroppable;
    if (pd.current) {
      pd.current = void 0;
      callUserFunction(pd.events.unset);
    }
  }
  function tryAutoCastle(state, orig, dest) {
    if (!state.autoCastle)
      return false;
    const king2 = state.pieces.get(orig);
    if (!king2 || king2.role !== "king")
      return false;
    const origPos = key2pos(orig);
    const destPos = key2pos(dest);
    if (origPos[1] !== 0 && origPos[1] !== 7 || origPos[1] !== destPos[1])
      return false;
    if (origPos[0] === 4 && !state.pieces.has(dest)) {
      if (destPos[0] === 6)
        dest = pos2keyUnsafe([7, destPos[1]]);
      else if (destPos[0] === 2)
        dest = pos2keyUnsafe([0, destPos[1]]);
    }
    const rook2 = state.pieces.get(dest);
    if (!rook2 || rook2.color !== king2.color || rook2.role !== "rook")
      return false;
    state.pieces.delete(orig);
    state.pieces.delete(dest);
    if (origPos[0] < destPos[0]) {
      state.pieces.set(pos2keyUnsafe([6, destPos[1]]), king2);
      state.pieces.set(pos2keyUnsafe([5, destPos[1]]), rook2);
    } else {
      state.pieces.set(pos2keyUnsafe([2, destPos[1]]), king2);
      state.pieces.set(pos2keyUnsafe([3, destPos[1]]), rook2);
    }
    return true;
  }
  function tryEnPassant(state, orig, dest) {
    const origPiece = state.pieces.get(orig);
    if (!origPiece || origPiece.role !== "pawn")
      return void 0;
    const origPos = key2pos(orig);
    const destPos = key2pos(dest);
    if (origPos[0] === destPos[0])
      return void 0;
    if (state.pieces.has(dest))
      return void 0;
    const captureKey = pos2key([destPos[0], origPos[1]]);
    if (!captureKey)
      return void 0;
    const captured = state.pieces.get(captureKey);
    if (!captured || captured.color === origPiece.color || captured.role !== "pawn")
      return void 0;
    state.pieces.delete(captureKey);
    return captured;
  }
  function baseMove(state, orig, dest) {
    const origPiece = state.pieces.get(orig), destPiece = state.pieces.get(dest);
    if (orig === dest || !origPiece)
      return false;
    const captured = destPiece && destPiece.color !== origPiece.color ? destPiece : tryEnPassant(state, orig, dest);
    if (dest === state.selected)
      unselect(state);
    callUserFunction(state.events.move, orig, dest, captured);
    if (!tryAutoCastle(state, orig, dest)) {
      state.pieces.set(dest, origPiece);
      state.pieces.delete(orig);
    }
    state.lastMove = [orig, dest];
    state.check = void 0;
    callUserFunction(state.events.change);
    return captured || true;
  }
  function baseNewPiece(state, piece, key, force) {
    if (state.pieces.has(key)) {
      if (force)
        state.pieces.delete(key);
      else
        return false;
    }
    callUserFunction(state.events.dropNewPiece, piece, key);
    state.pieces.set(key, piece);
    state.lastMove = [key];
    state.check = void 0;
    callUserFunction(state.events.change);
    state.movable.dests = void 0;
    state.turnColor = opposite(state.turnColor);
    return true;
  }
  function baseUserMove(state, orig, dest) {
    const result = baseMove(state, orig, dest);
    if (result) {
      state.movable.dests = void 0;
      state.turnColor = opposite(state.turnColor);
      state.animation.current = void 0;
    }
    return result;
  }
  function userMove(state, orig, dest) {
    if (canMove(state, orig, dest)) {
      const result = baseUserMove(state, orig, dest);
      if (result) {
        const holdTime = state.hold.stop();
        unselect(state);
        const metadata = {
          premove: false,
          ctrlKey: state.stats.ctrlKey,
          holdTime
        };
        if (result !== true)
          metadata.captured = result;
        callUserFunction(state.movable.events.after, orig, dest, metadata);
        return true;
      }
    } else if (canPremove(state, orig, dest)) {
      setPremove(state, orig, dest, {
        ctrlKey: state.stats.ctrlKey
      });
      unselect(state);
      return true;
    }
    unselect(state);
    return false;
  }
  function dropNewPiece(state, orig, dest, force) {
    const piece = state.pieces.get(orig);
    if (piece && (canDrop(state, orig, dest) || force)) {
      state.pieces.delete(orig);
      baseNewPiece(state, piece, dest, force);
      callUserFunction(state.movable.events.afterNewPiece, piece.role, dest, {
        premove: false,
        predrop: false
      });
    } else if (piece && canPredrop(state, orig, dest)) {
      setPredrop(state, piece.role, dest);
    } else {
      unsetPremove(state);
      unsetPredrop(state);
    }
    state.pieces.delete(orig);
    unselect(state);
  }
  function selectSquare(state, key, force) {
    callUserFunction(state.events.select, key);
    if (state.selected) {
      if (state.selected === key && !state.draggable.enabled) {
        unselect(state);
        state.hold.cancel();
        return;
      } else if ((state.selectable.enabled || force) && state.selected !== key) {
        if (userMove(state, state.selected, key)) {
          state.stats.dragged = false;
          return;
        }
      }
    }
    if ((state.selectable.enabled || state.draggable.enabled) && (isMovable(state, key) || isPremovable(state, key))) {
      setSelected(state, key);
      state.hold.start();
    }
  }
  function setSelected(state, key) {
    state.selected = key;
    if (!isPremovable(state, key))
      state.premovable.dests = void 0;
    else if (!state.premovable.customDests)
      state.premovable.dests = premove(state, key);
  }
  function unselect(state) {
    state.selected = void 0;
    state.premovable.dests = void 0;
    state.hold.cancel();
  }
  function isMovable(state, orig) {
    const piece = state.pieces.get(orig);
    return !!piece && (state.movable.color === "both" || state.movable.color === piece.color && state.turnColor === piece.color);
  }
  var canMove = (state, orig, dest) => orig !== dest && isMovable(state, orig) && (state.movable.free || !!state.movable.dests?.get(orig)?.includes(dest));
  function canDrop(state, orig, dest) {
    const piece = state.pieces.get(orig);
    return !!piece && (orig === dest || !state.pieces.has(dest)) && (state.movable.color === "both" || state.movable.color === piece.color && state.turnColor === piece.color);
  }
  function isPremovable(state, orig) {
    const piece = state.pieces.get(orig);
    return !!piece && state.premovable.enabled && state.movable.color === piece.color && state.turnColor !== piece.color;
  }
  var canPremove = (state, orig, dest) => orig !== dest && isPremovable(state, orig) && (state.premovable.customDests?.get(orig) ?? premove(state, orig)).includes(dest);
  function canPredrop(state, orig, dest) {
    const piece = state.pieces.get(orig);
    const destPiece = state.pieces.get(dest);
    return !!piece && (!destPiece || destPiece.color !== state.movable.color) && state.predroppable.enabled && (piece.role !== "pawn" || dest[1] !== "1" && dest[1] !== "8") && state.movable.color === piece.color && state.turnColor !== piece.color;
  }
  function isDraggable(state, orig) {
    const piece = state.pieces.get(orig);
    return !!piece && state.draggable.enabled && (state.movable.color === "both" || state.movable.color === piece.color && (state.turnColor === piece.color || state.premovable.enabled));
  }
  function playPremove(state) {
    const move3 = state.premovable.current;
    if (!move3)
      return false;
    const orig = move3[0], dest = move3[1];
    let success = false;
    if (canMove(state, orig, dest)) {
      const result = baseUserMove(state, orig, dest);
      if (result) {
        const metadata = { premove: true };
        if (result !== true)
          metadata.captured = result;
        callUserFunction(state.movable.events.after, orig, dest, metadata);
        success = true;
      }
    }
    unsetPremove(state);
    return success;
  }
  function playPredrop(state, validate) {
    const drop2 = state.predroppable.current;
    let success = false;
    if (!drop2)
      return false;
    if (validate(drop2)) {
      const piece = {
        role: drop2.role,
        color: state.movable.color
      };
      if (baseNewPiece(state, piece, drop2.key)) {
        callUserFunction(state.movable.events.afterNewPiece, drop2.role, drop2.key, {
          premove: false,
          predrop: true
        });
        success = true;
      }
    }
    unsetPredrop(state);
    return success;
  }
  function cancelMove(state) {
    unsetPremove(state);
    unsetPredrop(state);
    unselect(state);
  }
  function stop(state) {
    state.movable.color = state.movable.dests = state.animation.current = void 0;
    cancelMove(state);
  }
  function getKeyAtDomPos(pos, asWhite, bounds) {
    let file = Math.floor(8 * (pos[0] - bounds.left) / bounds.width);
    if (!asWhite)
      file = 7 - file;
    let rank = 7 - Math.floor(8 * (pos[1] - bounds.top) / bounds.height);
    if (!asWhite)
      rank = 7 - rank;
    return file >= 0 && file < 8 && rank >= 0 && rank < 8 ? pos2key([file, rank]) : void 0;
  }
  function getSnappedKeyAtDomPos(orig, pos, asWhite, bounds) {
    const origPos = key2pos(orig);
    const validSnapPos = allPos.filter((pos2) => samePos(origPos, pos2) || queenDir(origPos[0], origPos[1], pos2[0], pos2[1]) || knightDir(origPos[0], origPos[1], pos2[0], pos2[1]));
    const validSnapCenters = validSnapPos.map((pos2) => computeSquareCenter(pos2keyUnsafe(pos2), asWhite, bounds));
    const validSnapDistances = validSnapCenters.map((pos2) => distanceSq(pos, pos2));
    const [, closestSnapIndex] = validSnapDistances.reduce((a, b, index) => a[0] < b ? a : [b, index], [validSnapDistances[0], 0]);
    return pos2key(validSnapPos[closestSnapIndex]);
  }
  var whitePov = (s) => s.orientation === "white";

  // node_modules/@lichess-org/chessground/dist/fen.js
  var initial = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR";
  var roles = {
    p: "pawn",
    r: "rook",
    n: "knight",
    b: "bishop",
    q: "queen",
    k: "king"
  };
  var letters = {
    pawn: "p",
    rook: "r",
    knight: "n",
    bishop: "b",
    queen: "q",
    king: "k"
  };
  function read(fen) {
    if (fen === "start")
      fen = initial;
    const pieces = /* @__PURE__ */ new Map();
    let row = 7, col = 0;
    for (const c of fen) {
      switch (c) {
        case " ":
        case "[":
          return pieces;
        case "/":
          --row;
          if (row < 0)
            return pieces;
          col = 0;
          break;
        case "~": {
          const k = pos2key([col - 1, row]);
          const piece = k && pieces.get(k);
          if (piece)
            piece.promoted = true;
          break;
        }
        default: {
          const nb = c.charCodeAt(0);
          if (nb < 57)
            col += nb - 48;
          else {
            const role = c.toLowerCase();
            const key = pos2key([col, row]);
            if (key)
              pieces.set(key, {
                role: roles[role],
                color: c === role ? "black" : "white"
              });
            ++col;
          }
        }
      }
    }
    return pieces;
  }
  function write(pieces) {
    return invRanks.map((y) => files.map((x) => {
      const piece = pieces.get(x + y);
      if (piece) {
        let p = letters[piece.role];
        if (piece.color === "white")
          p = p.toUpperCase();
        if (piece.promoted)
          p += "~";
        return p;
      } else
        return "1";
    }).join("")).join("/").replace(/1{2,}/g, (s) => s.length.toString());
  }

  // node_modules/@lichess-org/chessground/dist/config.js
  function applyAnimation(state, config) {
    if (config.animation) {
      deepMerge2(state.animation, config.animation);
      if ((state.animation.duration || 0) < 70)
        state.animation.enabled = false;
    }
  }
  function configure(state, config) {
    if (config.movable?.dests)
      state.movable.dests = void 0;
    if (config.drawable?.autoShapes)
      state.drawable.autoShapes = [];
    deepMerge2(state, config);
    if (config.fen) {
      state.pieces = read(config.fen);
      state.drawable.shapes = config.drawable?.shapes || [];
    }
    if ("check" in config)
      setCheck(state, config.check || false);
    if ("lastMove" in config && !config.lastMove)
      state.lastMove = void 0;
    else if (config.lastMove)
      state.lastMove = config.lastMove;
    if (state.selected)
      setSelected(state, state.selected);
    applyAnimation(state, config);
    if (!state.movable.rookCastle && state.movable.dests) {
      const rank = state.movable.color === "white" ? "1" : "8", kingStartPos = "e" + rank, dests = state.movable.dests.get(kingStartPos), king2 = state.pieces.get(kingStartPos);
      if (!dests || !king2 || king2.role !== "king")
        return;
      state.movable.dests.set(kingStartPos, dests.filter((d) => !(d === "a" + rank && dests.includes("c" + rank)) && !(d === "h" + rank && dests.includes("g" + rank))));
    }
  }
  function deepMerge2(base, extend) {
    for (const key in extend) {
      if (key === "__proto__" || key === "constructor" || !Object.prototype.hasOwnProperty.call(extend, key))
        continue;
      if (Object.prototype.hasOwnProperty.call(base, key) && isPlainObject2(base[key]) && isPlainObject2(extend[key]))
        deepMerge2(base[key], extend[key]);
      else
        base[key] = extend[key];
    }
  }
  function isPlainObject2(o) {
    if (typeof o !== "object" || o === null)
      return false;
    const proto = Object.getPrototypeOf(o);
    return proto === Object.prototype || proto === null;
  }

  // node_modules/@lichess-org/chessground/dist/draw.js
  var brushes = ["green", "red", "blue", "yellow"];
  function start(state, e) {
    if (e.touches && e.touches.length > 1)
      return;
    e.stopPropagation();
    e.preventDefault();
    if (e.ctrlKey) {
      unselect(state);
    } else {
      cancelMove(state);
    }
    const pos = eventPosition(e), orig = getKeyAtDomPos(pos, whitePov(state), state.dom.bounds());
    if (!orig)
      return;
    state.drawable.current = {
      orig,
      pos,
      brush: eventBrush(e),
      snapToValidMove: state.drawable.defaultSnapToValidMove
    };
    processDraw(state);
  }
  function processDraw(state) {
    requestAnimationFrame(() => {
      const cur = state.drawable.current;
      if (cur) {
        const keyAtDomPos = getKeyAtDomPos(cur.pos, whitePov(state), state.dom.bounds());
        if (!keyAtDomPos) {
          cur.snapToValidMove = false;
        }
        const mouseSq = cur.snapToValidMove ? getSnappedKeyAtDomPos(cur.orig, cur.pos, whitePov(state), state.dom.bounds()) : keyAtDomPos;
        if (mouseSq !== cur.mouseSq) {
          cur.mouseSq = mouseSq;
          cur.dest = mouseSq !== cur.orig ? mouseSq : void 0;
          state.dom.redrawNow();
        }
        processDraw(state);
      }
    });
  }
  function move(state, e) {
    if (state.drawable.current)
      state.drawable.current.pos = eventPosition(e);
  }
  function end(state) {
    const cur = state.drawable.current;
    if (cur) {
      if (cur.mouseSq)
        addShape(state.drawable, cur);
      cancel(state);
    }
  }
  function cancel(state) {
    if (state.drawable.current) {
      state.drawable.current = void 0;
      state.dom.redraw();
    }
  }
  function clear(state) {
    if (state.drawable.shapes.length) {
      state.drawable.shapes = [];
      state.dom.redraw();
      onChange(state.drawable);
    }
  }
  var sameEndpoints = (s1, s2) => s1.orig === s2.orig && s1.dest === s2.dest;
  var sameColor = (s1, s2) => s1.brush === s2.brush;
  function eventBrush(e) {
    const modA = (e.shiftKey || e.ctrlKey) && isRightButton(e);
    const modB = e.altKey || e.metaKey || e.getModifierState?.("AltGraph");
    return brushes[(modA ? 1 : 0) + (modB ? 2 : 0)];
  }
  function addShape(drawable, cur) {
    const similar = drawable.shapes.find((s) => sameEndpoints(s, cur));
    if (similar)
      drawable.shapes = drawable.shapes.filter((s) => !sameEndpoints(s, cur));
    if (!similar || !sameColor(similar, cur))
      drawable.shapes.push({
        orig: cur.orig,
        dest: cur.dest,
        brush: cur.brush
      });
    onChange(drawable);
  }
  function onChange(drawable) {
    if (drawable.onChange)
      drawable.onChange(drawable.shapes);
  }

  // node_modules/@lichess-org/chessground/dist/drag.js
  function start2(s, e) {
    if (!(s.trustAllEvents || e.isTrusted))
      return;
    if (e.buttons !== void 0 && e.buttons > 1)
      return;
    if (e.touches && e.touches.length > 1)
      return;
    const bounds = s.dom.bounds(), position = eventPosition(e), orig = getKeyAtDomPos(position, whitePov(s), bounds);
    if (!orig)
      return;
    const piece = s.pieces.get(orig);
    const previouslySelected = s.selected;
    if (!previouslySelected && s.drawable.enabled && (s.drawable.eraseOnMovablePieceClick || !piece || piece.color !== s.turnColor))
      clear(s);
    if (e.cancelable !== false && (!e.touches || s.blockTouchScroll || piece || previouslySelected || pieceCloseTo(s, position)))
      e.preventDefault();
    else if (e.touches)
      return;
    const hadPremove = !!s.premovable.current;
    const hadPredrop = !!s.predroppable.current;
    s.stats.ctrlKey = e.ctrlKey;
    if (s.selected && canMove(s, s.selected, orig)) {
      anim((state) => selectSquare(state, orig), s);
    } else {
      selectSquare(s, orig);
    }
    const stillSelected = s.selected === orig;
    const element = pieceElementByKey(s, orig);
    if (piece && element && stillSelected && isDraggable(s, orig)) {
      s.draggable.current = {
        orig,
        piece,
        origPos: position,
        pos: position,
        started: s.draggable.autoDistance && s.stats.dragged,
        element,
        previouslySelected,
        originTarget: e.target,
        keyHasChanged: false
      };
      element.cgDragging = true;
      element.classList.add("dragging");
      const ghost = s.dom.elements.ghost;
      if (ghost) {
        ghost.className = `ghost ${piece.color} ${piece.role}`;
        translate(ghost, posToTranslate(bounds)(key2pos(orig), whitePov(s)));
        setVisible(ghost, true);
      }
      processDrag(s);
    } else {
      if (hadPremove)
        unsetPremove(s);
      if (hadPredrop)
        unsetPredrop(s);
    }
    s.dom.redraw();
  }
  function pieceCloseTo(s, pos) {
    const asWhite = whitePov(s), bounds = s.dom.bounds(), radiusSq = Math.pow(s.touchIgnoreRadius * bounds.width / 16, 2) * 2;
    for (const key of s.pieces.keys()) {
      const center = computeSquareCenter(key, asWhite, bounds);
      if (distanceSq(center, pos) <= radiusSq)
        return true;
    }
    return false;
  }
  function dragNewPiece(s, piece, e, force) {
    const key = "a0";
    s.pieces.set(key, piece);
    s.dom.redraw();
    const position = eventPosition(e);
    s.draggable.current = {
      orig: key,
      piece,
      origPos: position,
      pos: position,
      started: true,
      element: () => pieceElementByKey(s, key),
      originTarget: e.target,
      newPiece: true,
      force: !!force,
      keyHasChanged: false
    };
    processDrag(s);
  }
  function processDrag(s) {
    requestAnimationFrame(() => {
      const cur = s.draggable.current;
      if (!cur)
        return;
      if (s.animation.current?.plan.anims.has(cur.orig))
        s.animation.current = void 0;
      const origPiece = s.pieces.get(cur.orig);
      if (!origPiece || !samePiece(origPiece, cur.piece))
        cancel2(s);
      else {
        if (!cur.started && distanceSq(cur.pos, cur.origPos) >= Math.pow(s.draggable.distance, 2))
          cur.started = true;
        if (cur.started) {
          if (typeof cur.element === "function") {
            const found = cur.element();
            if (!found)
              return;
            found.cgDragging = true;
            found.classList.add("dragging");
            cur.element = found;
          }
          const bounds = s.dom.bounds();
          translate(cur.element, [
            cur.pos[0] - bounds.left - bounds.width / 16,
            cur.pos[1] - bounds.top - bounds.height / 16
          ]);
          if (s.jsHover)
            handleJsHover(s, cur);
          else
            cur.keyHasChanged || (cur.keyHasChanged = cur.orig !== getKeyAtDomPos(cur.pos, whitePov(s), bounds));
        }
      }
      processDrag(s);
    });
  }
  function handleJsHover(s, cur) {
    const hoveredKey = getKeyAtDomPos(cur.pos, whitePov(s), s.dom.bounds());
    if (cur.orig !== hoveredKey) {
      cur.keyHasChanged = true;
      if (hoveredKey) {
        const isValidMove = s.movable.dests?.get(cur.orig)?.includes(hoveredKey) ?? s.premovable.dests?.includes(hoveredKey);
        if (isValidMove) {
          const hoveredValidDestSquare = s.dom.elements.board.querySelector(`.move-dest[data-key="${hoveredKey}"], .premove-dest[data-key="${hoveredKey}"]`);
          if (hoveredValidDestSquare && !hoveredValidDestSquare.classList.contains("hover")) {
            resetHoverState(s);
            hoveredValidDestSquare.classList.add("hover");
          }
        } else {
          resetHoverState(s);
        }
      }
    } else {
      resetHoverState(s);
    }
  }
  function resetHoverState(s) {
    const squares = s.dom.elements.board.querySelectorAll(`.move-dest, .premove-dest`);
    if (squares.length > 0) {
      squares.forEach((sq) => sq.classList.remove("hover"));
    }
  }
  function move2(s, e) {
    if (s.draggable.current && (!e.touches || e.touches.length < 2)) {
      s.draggable.current.pos = eventPosition(e);
    }
  }
  function end2(s, e) {
    const cur = s.draggable.current;
    if (!cur)
      return;
    if (e.type === "touchend" && e.cancelable !== false)
      e.preventDefault();
    if (e.type === "touchend" && cur.originTarget !== e.target && !cur.newPiece) {
      s.draggable.current = void 0;
      return;
    }
    unsetPremove(s);
    unsetPredrop(s);
    const eventPos = eventPosition(e) || cur.pos;
    const dest = getKeyAtDomPos(eventPos, whitePov(s), s.dom.bounds());
    if (dest && cur.started && cur.orig !== dest) {
      if (cur.newPiece)
        dropNewPiece(s, cur.orig, dest, cur.force);
      else {
        s.stats.ctrlKey = e.ctrlKey;
        if (userMove(s, cur.orig, dest))
          s.stats.dragged = true;
      }
    } else if (cur.newPiece) {
      s.pieces.delete(cur.orig);
    } else if (s.draggable.deleteOnDropOff && !dest) {
      s.pieces.delete(cur.orig);
      callUserFunction(s.events.change);
    }
    if ((cur.orig === cur.previouslySelected || cur.keyHasChanged) && (cur.orig === dest || !dest))
      unselect(s);
    else if (!s.selectable.enabled)
      unselect(s);
    removeDragElements(s);
    s.draggable.current = void 0;
    s.dom.redraw();
  }
  function cancel2(s) {
    const cur = s.draggable.current;
    if (cur) {
      if (cur.newPiece)
        s.pieces.delete(cur.orig);
      s.draggable.current = void 0;
      unselect(s);
      removeDragElements(s);
      s.dom.redraw();
    }
  }
  function removeDragElements(s) {
    const e = s.dom.elements;
    if (e.ghost)
      setVisible(e.ghost, false);
  }
  function pieceElementByKey(s, key) {
    let el = s.dom.elements.board.firstChild;
    while (el) {
      if (el.cgKey === key && el.tagName === "PIECE")
        return el;
      el = el.nextSibling;
    }
    return void 0;
  }

  // node_modules/@lichess-org/chessground/dist/explosion.js
  function explosion(state, keys) {
    state.exploding = { stage: 1, keys };
    state.dom.redraw();
    setTimeout(() => {
      setStage(state, 2);
      setTimeout(() => setStage(state, void 0), 120);
    }, 120);
  }
  function setStage(state, stage) {
    if (state.exploding) {
      if (stage)
        state.exploding.stage = stage;
      else
        state.exploding = void 0;
      state.dom.redraw();
    }
  }

  // node_modules/@lichess-org/chessground/dist/api.js
  function start3(state, redrawAll) {
    function toggleOrientation2() {
      toggleOrientation(state);
      redrawAll();
    }
    return {
      set(config) {
        if (config.orientation && config.orientation !== state.orientation)
          toggleOrientation2();
        applyAnimation(state, config);
        (config.fen ? anim : render)((state2) => configure(state2, config), state);
      },
      state,
      getFen: () => write(state.pieces),
      toggleOrientation: toggleOrientation2,
      setPieces(pieces) {
        anim((state2) => setPieces(state2, pieces), state);
      },
      selectSquare(key, force) {
        if (key)
          anim((state2) => selectSquare(state2, key, force), state);
        else if (state.selected) {
          unselect(state);
          state.dom.redraw();
        }
      },
      move(orig, dest) {
        anim((state2) => baseMove(state2, orig, dest), state);
      },
      newPiece(piece, key) {
        anim((state2) => baseNewPiece(state2, piece, key), state);
      },
      playPremove() {
        if (state.premovable.current) {
          if (anim(playPremove, state))
            return true;
          state.dom.redraw();
        }
        return false;
      },
      playPredrop(validate) {
        if (state.predroppable.current) {
          const result = playPredrop(state, validate);
          state.dom.redraw();
          return result;
        }
        return false;
      },
      cancelPremove() {
        render(unsetPremove, state);
      },
      cancelPredrop() {
        render(unsetPredrop, state);
      },
      cancelMove() {
        render((state2) => {
          cancelMove(state2);
          cancel2(state2);
        }, state);
      },
      stop() {
        render((state2) => {
          stop(state2);
          cancel2(state2);
        }, state);
      },
      explode(keys) {
        explosion(state, keys);
      },
      setAutoShapes(shapes) {
        render((state2) => state2.drawable.autoShapes = shapes, state);
      },
      setShapes(shapes) {
        render((state2) => state2.drawable.shapes = shapes.slice(), state);
      },
      getKeyAtDomPos(pos) {
        return getKeyAtDomPos(pos, whitePov(state), state.dom.bounds());
      },
      redrawAll,
      dragNewPiece(piece, event, force) {
        dragNewPiece(state, piece, event, force);
      },
      destroy() {
        stop(state);
        state.dom.unbind?.();
        state.dom.destroyed = true;
      }
    };
  }

  // node_modules/@lichess-org/chessground/dist/sync.js
  function syncShapes(shapes, root, renderShape3) {
    const hashesInDom = /* @__PURE__ */ new Map(), toRemove = [];
    for (const sc of shapes)
      hashesInDom.set(sc.hash, false);
    let el = root.firstElementChild, elHash;
    while (el) {
      elHash = el.getAttribute("cgHash");
      if (hashesInDom.has(elHash))
        hashesInDom.set(elHash, true);
      else
        toRemove.push(el);
      el = el.nextElementSibling;
    }
    for (const el2 of toRemove)
      root.removeChild(el2);
    for (const sc of shapes) {
      if (!hashesInDom.get(sc.hash))
        root.appendChild(renderShape3(sc));
    }
  }

  // node_modules/@lichess-org/chessground/dist/autoPieces.js
  function render2(state, autoPieceEl) {
    const autoPieces = state.drawable.autoShapes.filter((autoShape) => autoShape.piece);
    const autoPieceShapes = autoPieces.map((s) => {
      return {
        shape: s,
        hash: hash(s),
        current: false,
        pendingErase: false
      };
    });
    syncShapes(autoPieceShapes, autoPieceEl, (shape) => renderShape(state, shape, state.dom.bounds()));
  }
  function renderResized(state) {
    const asWhite = whitePov(state), posToTranslate2 = posToTranslate(state.dom.bounds());
    let el = state.dom.elements.autoPieces?.firstChild;
    while (el) {
      translateAndScale(el, posToTranslate2(key2pos(el.cgKey), asWhite), el.cgScale);
      el = el.nextSibling;
    }
  }
  function renderShape(state, { shape, hash: hash2 }, bounds) {
    const orig = shape.orig;
    const role = shape.piece?.role;
    const color = shape.piece?.color;
    const scale = shape.piece?.scale;
    const pieceEl = createEl("piece", `${role} ${color}`);
    pieceEl.setAttribute("cgHash", hash2);
    pieceEl.cgKey = orig;
    pieceEl.cgScale = scale;
    translateAndScale(pieceEl, posToTranslate(bounds)(key2pos(orig), whitePov(state)), scale);
    return pieceEl;
  }
  var hash = (autoPiece) => [autoPiece.orig, autoPiece.piece?.role, autoPiece.piece?.color, autoPiece.piece?.scale].join(",");

  // node_modules/@lichess-org/chessground/dist/drop.js
  function drop(s, e) {
    if (!s.dropmode.active)
      return;
    unsetPremove(s);
    unsetPredrop(s);
    const piece = s.dropmode.piece;
    if (piece) {
      s.pieces.set("a0", piece);
      const position = eventPosition(e);
      const dest = position && getKeyAtDomPos(position, whitePov(s), s.dom.bounds());
      if (dest)
        dropNewPiece(s, "a0", dest);
    }
    s.dom.redraw();
  }

  // node_modules/@lichess-org/chessground/dist/events.js
  function bindBoard(s) {
    const boardEl = s.dom.elements.board;
    if (s.disableContextMenu || s.drawable.enabled) {
      boardEl.addEventListener("contextmenu", (e) => e.preventDefault());
    }
    if (s.viewOnly)
      return;
    const onStart = startDragOrDraw(s);
    boardEl.addEventListener("touchstart", onStart, {
      passive: false
    });
    boardEl.addEventListener("mousedown", onStart, {
      passive: false
    });
  }
  function bindDocument(s, onResize) {
    const unbinds = [];
    if ("ResizeObserver" in window) {
      const ro = new ResizeObserver(onResize);
      ro.observe(s.dom.elements.wrap);
      unbinds.push(() => ro.disconnect());
    } else
      unbinds.push(unbindable(document.body, "chessground.resize", onResize));
    if (!s.viewOnly) {
      const onmove = dragOrDraw(s, move2, move);
      const onend = dragOrDraw(s, end2, end);
      for (const ev of ["touchmove", "mousemove"])
        unbinds.push(unbindable(document, ev, onmove));
      for (const ev of ["touchend", "mouseup"])
        unbinds.push(unbindable(document, ev, onend));
      const onScroll = () => s.dom.bounds.clear();
      unbinds.push(unbindable(document, "scroll", onScroll, { capture: true, passive: true }));
      unbinds.push(unbindable(window, "resize", onScroll, { passive: true }));
    }
    return () => unbinds.forEach((f) => f());
  }
  function unbindable(el, eventName, callback, options) {
    el.addEventListener(eventName, callback, options);
    return () => el.removeEventListener(eventName, callback, options);
  }
  var startDragOrDraw = (s) => (e) => {
    if (s.draggable.current)
      cancel2(s);
    else if (s.drawable.current)
      cancel(s);
    else if (e.shiftKey || isRightButton(e)) {
      if (s.drawable.enabled)
        start(s, e);
    } else if (!s.viewOnly) {
      if (s.dropmode.active)
        drop(s, e);
      else
        start2(s, e);
    }
  };
  var dragOrDraw = (s, withDrag, withDraw) => (e) => {
    if (s.drawable.current) {
      if (s.drawable.enabled)
        withDraw(s, e);
    } else if (!s.viewOnly)
      withDrag(s, e);
  };

  // node_modules/@lichess-org/chessground/dist/render.js
  function render3(s) {
    const asWhite = whitePov(s), posToTranslate2 = posToTranslate(s.dom.bounds()), boardEl = s.dom.elements.board, pieces = s.pieces, curAnim = s.animation.current, anims = curAnim ? curAnim.plan.anims : /* @__PURE__ */ new Map(), fadings = curAnim ? curAnim.plan.fadings : /* @__PURE__ */ new Map(), curDrag = s.draggable.current, samePieces = /* @__PURE__ */ new Set(), movedPieces = /* @__PURE__ */ new Map(), desiredSquares = computeSquareClasses(s), availableSquares = /* @__PURE__ */ new Map();
    let k, el, pieceAtKey, elPieceName, anim2, fading, pMvdset, pMvd, sAvail;
    el = boardEl.firstChild;
    while (el) {
      k = el.cgKey;
      if (isPieceNode(el)) {
        pieceAtKey = pieces.get(k);
        anim2 = anims.get(k);
        fading = fadings.get(k);
        elPieceName = el.cgPiece;
        if (el.cgDragging && (!curDrag || curDrag.orig !== k)) {
          el.classList.remove("dragging");
          translate(el, posToTranslate2(key2pos(k), asWhite));
          el.cgDragging = false;
        }
        if (!fading && el.cgFading) {
          el.cgFading = false;
          el.classList.remove("fading");
        }
        if (pieceAtKey) {
          if (anim2 && el.cgAnimating && elPieceName === pieceNameOf(pieceAtKey)) {
            const pos = key2pos(k);
            pos[0] += anim2[2];
            pos[1] += anim2[3];
            el.classList.add("anim");
            translate(el, posToTranslate2(pos, asWhite));
          } else if (el.cgAnimating) {
            el.cgAnimating = false;
            el.classList.remove("anim");
            translate(el, posToTranslate2(key2pos(k), asWhite));
            if (s.addPieceZIndex)
              el.style.zIndex = posZIndex(key2pos(k), asWhite);
          }
          if (elPieceName === pieceNameOf(pieceAtKey) && (!fading || !el.cgFading))
            samePieces.add(k);
          else if (fading && elPieceName === pieceNameOf(fading)) {
            el.classList.add("fading");
            el.cgFading = true;
          } else
            appendValue(movedPieces, elPieceName, el);
        } else
          appendValue(movedPieces, elPieceName, el);
      } else if (isSquareNode(el)) {
        const cls = el.className;
        if (desiredSquares.get(k) === cls) {
          setVisible(el, true);
          desiredSquares.delete(k);
        } else
          appendValue(availableSquares, cls, el);
      }
      el = el.nextSibling;
    }
    for (const [sk, className] of desiredSquares) {
      sAvail = availableSquares.get(className)?.pop();
      const translation = posToTranslate2(key2pos(sk), asWhite);
      if (sAvail) {
        sAvail.cgKey = sk;
        if (s.jsHover)
          sAvail.dataset["key"] = sk;
        translate(sAvail, translation);
        setVisible(sAvail, true);
      } else {
        const squareNode = createEl("square", className);
        squareNode.cgKey = sk;
        if (s.jsHover)
          squareNode.dataset["key"] = sk;
        translate(squareNode, translation);
        boardEl.insertBefore(squareNode, boardEl.firstChild);
      }
    }
    for (const [, nodes] of availableSquares.entries()) {
      for (const node of nodes)
        setVisible(node, false);
    }
    for (const [k2, p] of pieces) {
      anim2 = anims.get(k2);
      if (!samePieces.has(k2)) {
        pMvdset = movedPieces.get(pieceNameOf(p));
        pMvd = pMvdset && pMvdset.pop();
        if (pMvd) {
          pMvd.cgKey = k2;
          if (pMvd.cgFading) {
            pMvd.classList.remove("fading");
            pMvd.cgFading = false;
          }
          const pos = key2pos(k2);
          if (s.addPieceZIndex)
            pMvd.style.zIndex = posZIndex(pos, asWhite);
          if (anim2) {
            pMvd.cgAnimating = true;
            pMvd.classList.add("anim");
            pos[0] += anim2[2];
            pos[1] += anim2[3];
          }
          translate(pMvd, posToTranslate2(pos, asWhite));
        } else {
          const pieceName = pieceNameOf(p), pieceNode = createEl("piece", pieceName), pos = key2pos(k2);
          pieceNode.cgPiece = pieceName;
          pieceNode.cgKey = k2;
          if (anim2) {
            pieceNode.cgAnimating = true;
            pos[0] += anim2[2];
            pos[1] += anim2[3];
          }
          translate(pieceNode, posToTranslate2(pos, asWhite));
          if (s.addPieceZIndex)
            pieceNode.style.zIndex = posZIndex(pos, asWhite);
          boardEl.appendChild(pieceNode);
        }
      }
    }
    for (const nodes of movedPieces.values())
      removeNodes(s, nodes);
  }
  function renderResized2(s) {
    const asWhite = whitePov(s), posToTranslate2 = posToTranslate(s.dom.bounds());
    let el = s.dom.elements.board.firstChild;
    while (el) {
      if (isPieceNode(el) && !el.cgAnimating || isSquareNode(el)) {
        translate(el, posToTranslate2(key2pos(el.cgKey), asWhite));
      }
      el = el.nextSibling;
    }
  }
  function updateBounds(s) {
    const bounds = s.dom.elements.wrap.getBoundingClientRect();
    const container = s.dom.elements.container;
    const ratio = bounds.height / bounds.width;
    const width = Math.floor(bounds.width * window.devicePixelRatio / 8) * 8 / window.devicePixelRatio;
    const height = width * ratio;
    container.style.width = width + "px";
    container.style.height = height + "px";
    s.dom.bounds.clear();
    s.addDimensionsCssVarsTo?.style.setProperty("---cg-width", width + "px");
    s.addDimensionsCssVarsTo?.style.setProperty("---cg-height", height + "px");
  }
  var isPieceNode = (el) => el.tagName === "PIECE";
  var isSquareNode = (el) => el.tagName === "SQUARE";
  function removeNodes(s, nodes) {
    for (const node of nodes)
      s.dom.elements.board.removeChild(node);
  }
  function posZIndex(pos, asWhite) {
    const minZ = 3;
    const rank = pos[1];
    const z = asWhite ? minZ + 7 - rank : minZ + rank;
    return `${z}`;
  }
  var pieceNameOf = (piece) => `${piece.color} ${piece.role}`;
  var normalizeLastMoveStandardRookCastle = (s, k) => !!s.lastMove?.[1] && !s.pieces.has(s.lastMove[1]) && s.lastMove[0][0] === "e" && ["h", "a"].includes(s.lastMove[1][0]) && s.lastMove[0][1] === s.lastMove[1][1] && squaresBetween(...key2pos(s.lastMove[0]), ...key2pos(s.lastMove[1])).some((sq) => s.pieces.has(sq)) ? (k > s.lastMove[0] ? "g" : "c") + k[1] : k;
  function computeSquareClasses(s) {
    const squares = /* @__PURE__ */ new Map();
    if (s.lastMove && s.highlight.lastMove)
      for (const [i, k] of s.lastMove.entries())
        addSquare(squares, i === 1 ? normalizeLastMoveStandardRookCastle(s, k) : k, "last-move");
    if (s.check && s.highlight.check)
      addSquare(squares, s.check, "check");
    if (s.selected) {
      addSquare(squares, s.selected, "selected");
      if (s.movable.showDests) {
        for (const k of s.movable.dests?.get(s.selected) ?? [])
          addSquare(squares, k, "move-dest" + (s.pieces.has(k) ? " oc" : ""));
        for (const k of s.premovable.customDests?.get(s.selected) ?? s.premovable.dests ?? [])
          addSquare(squares, k, "premove-dest" + (s.pieces.has(k) ? " oc" : ""));
      }
    }
    const premove2 = s.premovable.current;
    if (premove2)
      for (const k of premove2)
        addSquare(squares, k, "current-premove");
    else if (s.predroppable.current)
      addSquare(squares, s.predroppable.current.key, "current-premove");
    const o = s.exploding;
    if (o)
      for (const k of o.keys)
        addSquare(squares, k, "exploding" + o.stage);
    if (s.highlight.custom) {
      s.highlight.custom.forEach((v, k) => {
        addSquare(squares, k, v);
      });
    }
    return squares;
  }
  function addSquare(squares, key, klass) {
    const classes = squares.get(key);
    if (classes)
      squares.set(key, `${classes} ${klass}`);
    else
      squares.set(key, klass);
  }
  function appendValue(map, key, value) {
    const arr = map.get(key);
    if (arr)
      arr.push(value);
    else
      map.set(key, [value]);
  }

  // node_modules/@lichess-org/chessground/dist/state.js
  function defaults2() {
    return {
      pieces: read(initial),
      orientation: "white",
      turnColor: "white",
      coordinates: true,
      coordinatesOnSquares: false,
      ranksPosition: "right",
      autoCastle: true,
      viewOnly: false,
      disableContextMenu: false,
      addPieceZIndex: false,
      blockTouchScroll: false,
      touchIgnoreRadius: 1,
      pieceKey: false,
      trustAllEvents: false,
      jsHover: false,
      highlight: {
        lastMove: true,
        check: true
      },
      animation: {
        enabled: true,
        duration: 200
      },
      movable: {
        free: true,
        color: "both",
        showDests: true,
        events: {},
        rookCastle: true
      },
      premovable: {
        enabled: true,
        showDests: true,
        castle: true,
        additionalPremoveRequirements: (_) => true,
        events: {}
      },
      predroppable: {
        enabled: false,
        events: {}
      },
      draggable: {
        enabled: true,
        distance: 3,
        autoDistance: true,
        showGhost: true,
        deleteOnDropOff: false
      },
      dropmode: {
        active: false
      },
      selectable: {
        enabled: true
      },
      stats: {
        // on touchscreen, default to "tap-tap" moves
        // instead of drag
        dragged: !("ontouchstart" in window)
      },
      events: {},
      drawable: {
        enabled: true,
        // can draw
        visible: true,
        // can view
        defaultSnapToValidMove: true,
        eraseOnMovablePieceClick: true,
        shapes: [],
        autoShapes: [],
        brushes: {
          green: { key: "g", color: "#15781B", opacity: 1, lineWidth: 10 },
          red: { key: "r", color: "#882020", opacity: 1, lineWidth: 10 },
          blue: { key: "b", color: "#003088", opacity: 1, lineWidth: 10 },
          yellow: { key: "y", color: "#e68f00", opacity: 1, lineWidth: 10 },
          paleBlue: { key: "pb", color: "#003088", opacity: 0.4, lineWidth: 15 },
          paleGreen: { key: "pg", color: "#15781B", opacity: 0.4, lineWidth: 15 },
          paleRed: { key: "pr", color: "#882020", opacity: 0.4, lineWidth: 15 },
          paleGrey: {
            key: "pgr",
            color: "#4a4a4a",
            opacity: 0.35,
            lineWidth: 15
          },
          purple: { key: "purple", color: "#68217a", opacity: 0.65, lineWidth: 10 },
          pink: { key: "pink", color: "#ee2080", opacity: 0.5, lineWidth: 10 },
          white: { key: "white", color: "white", opacity: 1, lineWidth: 10 },
          paleWhite: { key: "pwhite", color: "white", opacity: 0.6, lineWidth: 10 },
          variation: { key: "variation", color: "white", opacity: 0.5, lineWidth: 12 }
        },
        prevSvgHash: ""
      },
      hold: timer()
    };
  }

  // node_modules/@lichess-org/chessground/dist/svg.js
  function createDefs() {
    const defs = createElement2("defs");
    const filter = setAttributes(createElement2("filter"), { id: "cg-filter-blur" });
    filter.appendChild(setAttributes(createElement2("feGaussianBlur"), { stdDeviation: "0.013" }));
    defs.appendChild(filter);
    return defs;
  }
  function renderSvg(state, els) {
    const d = state.drawable, curD = d.current, cur = curD && curD.mouseSq ? curD : void 0, dests = /* @__PURE__ */ new Map(), bounds = state.dom.bounds(), nonPieceAutoShapes = d.autoShapes.filter((autoShape) => !autoShape.piece);
    for (const s of d.shapes.concat(nonPieceAutoShapes).concat(cur ? [cur] : [])) {
      if (!s.dest)
        continue;
      const sources = dests.get(s.dest) ?? /* @__PURE__ */ new Set(), from = pos2user(orient(key2pos(s.orig), state.orientation), bounds), to = pos2user(orient(key2pos(s.dest), state.orientation), bounds);
      sources.add(angleToSlot(moveAngle(from, to)));
      dests.set(s.dest, sources);
    }
    const shapes = [];
    const pendingEraseIdx = cur ? d.shapes.findIndex((s) => sameEndpoints(s, cur) && sameColor(s, cur)) : -1;
    for (const [idx, s] of d.shapes.concat(nonPieceAutoShapes).entries()) {
      const isPendingErase = pendingEraseIdx !== -1 && pendingEraseIdx === idx;
      shapes.push({
        shape: s,
        current: false,
        pendingErase: isPendingErase,
        hash: shapeHash(s, isShort(s.dest, dests), false, bounds, isPendingErase, angleCount(s.dest, dests))
      });
    }
    if (cur && pendingEraseIdx === -1)
      shapes.push({
        shape: cur,
        current: true,
        hash: shapeHash(cur, isShort(cur.dest, dests), true, bounds, false, angleCount(cur.dest, dests)),
        pendingErase: false
      });
    const fullHash = shapes.map((sc) => sc.hash).join(";");
    if (fullHash === state.drawable.prevSvgHash)
      return;
    state.drawable.prevSvgHash = fullHash;
    syncDefs(d, shapes, els);
    syncShapes2(shapes, els, (s) => renderShape2(state, s, d.brushes, dests, bounds));
  }
  function syncDefs(d, shapes, els) {
    for (const shapesEl of [els.shapes, els.shapesBelow]) {
      const defsEl = shapesEl.querySelector("defs");
      const thisPlane = shapes.filter((s) => shapesEl === els.shapesBelow === !!s.shape.below);
      const brushes2 = /* @__PURE__ */ new Map();
      for (const s of thisPlane.filter((s2) => s2.shape.dest && s2.shape.brush)) {
        const brush = makeCustomBrush(d.brushes[s.shape.brush], s.shape.modifiers);
        const { key, color } = hiliteOf(s.shape);
        if (key && color)
          brushes2.set(key, { key, color, opacity: 1, lineWidth: 1 });
        brushes2.set(brush.key, brush);
      }
      const keysInDom = /* @__PURE__ */ new Set();
      let el = defsEl.firstElementChild;
      while (el) {
        keysInDom.add(el.getAttribute("cgKey"));
        el = el.nextElementSibling;
      }
      for (const [key, brush] of brushes2.entries()) {
        if (!keysInDom.has(key))
          defsEl.appendChild(renderMarker(brush));
      }
    }
  }
  function syncShapes2(shapes, els, renderShape3) {
    for (const [shapesEl, customEl] of [
      [els.shapes, els.custom],
      [els.shapesBelow, els.customBelow]
    ]) {
      const [shapesG, customG] = [shapesEl, customEl].map((el) => el.querySelector("g"));
      const thisPlane = shapes.filter((s) => shapesEl === els.shapesBelow === !!s.shape.below);
      const hashesInDom = /* @__PURE__ */ new Map();
      for (const sc of thisPlane)
        hashesInDom.set(sc.hash, false);
      for (const root of [shapesG, customG]) {
        const toRemove = [];
        let el = root.firstElementChild, elHash;
        while (el) {
          elHash = el.getAttribute("cgHash");
          if (hashesInDom.has(elHash))
            hashesInDom.set(elHash, true);
          else
            toRemove.push(el);
          el = el.nextElementSibling;
        }
        for (const el2 of toRemove)
          root.removeChild(el2);
      }
      for (const sc of thisPlane.filter((s) => !hashesInDom.get(s.hash))) {
        for (const svg of renderShape3(sc)) {
          if (svg.isCustom)
            customG.appendChild(svg.el);
          else
            shapesG.appendChild(svg.el);
        }
      }
    }
  }
  function shapeHash({ orig, dest, brush, piece, modifiers, customSvg, label, below }, shorten, current, bounds, pendingErase, angleCountOfDest) {
    return [
      bounds.width,
      bounds.height,
      current,
      pendingErase && "pendingErase",
      angleCountOfDest,
      orig,
      dest,
      brush,
      shorten && "-",
      piece && pieceHash(piece),
      modifiers && modifiersHash(modifiers),
      customSvg && `custom-${textHash(customSvg.html)},${customSvg.center?.[0] ?? "o"}`,
      label && `label-${textHash(label.text)}`,
      below && "below"
    ].filter(Boolean).join(",");
  }
  var pieceHash = (piece) => [piece.color, piece.role, piece.scale].filter(Boolean).join(",");
  var modifiersHash = (m) => [m.lineWidth, m.hilite].filter(Boolean).join(",");
  function textHash(s) {
    let h2 = 0;
    for (let i = 0; i < s.length; i++) {
      h2 = (h2 << 5) - h2 + s.charCodeAt(i) >>> 0;
    }
    return h2.toString();
  }
  function renderShape2(state, { shape, current, pendingErase, hash: hash2 }, brushes2, dests, bounds) {
    const from = pos2user(orient(key2pos(shape.orig), state.orientation), bounds), to = shape.dest ? pos2user(orient(key2pos(shape.dest), state.orientation), bounds) : from, brush = shape.brush && makeCustomBrush(brushes2[shape.brush], shape.modifiers), slots = dests.get(shape.dest), svgs = [];
    if (brush) {
      const el = setAttributes(createElement2("g"), { cgHash: hash2 });
      svgs.push({ el });
      if (from[0] !== to[0] || from[1] !== to[1])
        el.appendChild(renderArrow(shape, brush, from, to, current, isShort(shape.dest, dests), pendingErase));
      else
        el.appendChild(renderCircle(brushes2[shape.brush], from, current, bounds, pendingErase, shape.modifiers?.hilite));
    }
    if (shape.label) {
      const label = shape.label;
      label.fill ?? (label.fill = shape.brush && brushes2[shape.brush].color);
      const corner = shape.brush ? void 0 : "tr";
      svgs.push({ el: renderLabel(label, hash2, from, to, slots, corner), isCustom: true });
    }
    if (shape.customSvg) {
      const on = shape.customSvg.center ?? "orig";
      const [x, y] = on === "label" ? labelCoords(from, to, slots).map((c) => c - 0.5) : on === "dest" ? to : from;
      const el = setAttributes(createElement2("g"), { transform: `translate(${x},${y})`, cgHash: hash2 });
      el.innerHTML = `<svg width="1" height="1" viewBox="0 0 100 100">${shape.customSvg.html}</svg>`;
      svgs.push({ el, isCustom: true });
    }
    return svgs;
  }
  function renderCircle(brush, at, current, bounds, pendingErase, hiliteColor) {
    const widths = circleWidth(), radius = (bounds.width + bounds.height) / (4 * Math.max(bounds.width, bounds.height));
    function renderOneCircle(isHilite) {
      return setAttributes(createElement2("circle"), {
        stroke: isHilite ? hiliteColor : brush.color,
        "stroke-width": widths[current ? 0 : 1] * (isHilite ? 2 : 1),
        fill: "none",
        opacity: hiliteColor && !pendingErase ? 1 : opacity(brush, current, pendingErase),
        cx: at[0],
        cy: at[1],
        r: radius - widths[1] / 2
      });
    }
    if (!hiliteColor)
      return renderOneCircle(false);
    const g = setAttributes(createElement2("g"), { opacity: brush.opacity });
    const blurred = setAttributes(createElement2("g"), { filter: "url(#cg-filter-blur)" });
    blurred.appendChild(renderOneCircle(true));
    g.appendChild(blurred);
    g.appendChild(renderOneCircle(false));
    return g;
  }
  function renderArrow(s, brush, from, to, current, shorten, pendingErase) {
    function renderLine(isHilite) {
      const m = arrowMargin(shorten && !current), dx = to[0] - from[0], dy = to[1] - from[1], angle = Math.atan2(dy, dx), xo = Math.cos(angle) * m, yo = Math.sin(angle) * m;
      const hilite = hiliteOf(s);
      return setAttributes(createElement2("line"), {
        stroke: isHilite ? hilite.color : brush.color,
        "stroke-width": lineWidth(brush, current) * (isHilite ? 1.14 : 1),
        "stroke-linecap": "round",
        "marker-end": `url(#arrowhead-${isHilite ? hilite.key : brush.key})`,
        opacity: s.modifiers?.hilite && !pendingErase ? 1 : opacity(brush, current, pendingErase),
        x1: from[0],
        y1: from[1],
        x2: to[0] - xo,
        y2: to[1] - yo
      });
    }
    if (!s.modifiers?.hilite)
      return renderLine(false);
    const g = setAttributes(createElement2("g"), { opacity: brush.opacity });
    const blurred = setAttributes(createElement2("g"), { filter: "url(#cg-filter-blur)" });
    blurred.appendChild(filterBox(from, to));
    blurred.appendChild(renderLine(true));
    g.appendChild(blurred);
    g.appendChild(renderLine(false));
    return g;
  }
  function renderMarker(brush) {
    const marker = setAttributes(createElement2("marker"), {
      id: "arrowhead-" + brush.key,
      orient: "auto",
      overflow: "visible",
      markerWidth: 4,
      markerHeight: 4,
      refX: brush.key.startsWith("hilite") ? 1.86 : 2.05,
      refY: 2
    });
    marker.appendChild(setAttributes(createElement2("path"), {
      d: "M0,0 V4 L3,2 Z",
      fill: brush.color
    }));
    marker.setAttribute("cgKey", brush.key);
    return marker;
  }
  function renderLabel(label, hash2, from, to, slots, corner) {
    const labelSize = 0.4, fontSize = labelSize * 0.75 ** label.text.length, at = labelCoords(from, to, slots), cornerOff = corner === "tr" ? 0.4 : 0, g = setAttributes(createElement2("g"), {
      transform: `translate(${at[0] + cornerOff},${at[1] - cornerOff})`,
      cgHash: hash2
    });
    g.appendChild(setAttributes(createElement2("circle"), {
      r: labelSize / 2,
      "fill-opacity": corner ? 1 : 0.8,
      "stroke-opacity": corner ? 1 : 0.7,
      "stroke-width": 0.03,
      fill: label.fill ?? "#666",
      stroke: "white"
    }));
    const labelEl = setAttributes(createElement2("text"), {
      "font-size": fontSize,
      "font-family": "Noto Sans",
      "text-anchor": "middle",
      fill: "white",
      y: 0.13 * 0.75 ** label.text.length
    });
    labelEl.innerHTML = label.text;
    g.appendChild(labelEl);
    return g;
  }
  var orient = (pos, color) => color === "white" ? pos : [7 - pos[0], 7 - pos[1]];
  var mod = (n, m) => (n % m + m) % m;
  var rotateAngleSlot = (slot, steps) => mod(slot + steps, 16);
  var anyTwoCloserThan90Degrees = (slots) => [...slots].some((slot) => [-3, -2, -1, 1, 2, 3].some((i) => slots.has(rotateAngleSlot(slot, i))));
  var isShort = (dest, dests) => !!dest && dests.has(dest) && anyTwoCloserThan90Degrees(dests.get(dest));
  var createElement2 = (tagName2) => document.createElementNS("http://www.w3.org/2000/svg", tagName2);
  var angleCount = (dest, dests) => dest && dests.has(dest) ? dests.get(dest).size : 0;
  function setAttributes(el, attrs) {
    for (const key in attrs) {
      if (Object.prototype.hasOwnProperty.call(attrs, key))
        el.setAttribute(key, attrs[key]);
    }
    return el;
  }
  var makeCustomBrush = (base, modifiers) => !modifiers ? base : {
    color: base.color,
    opacity: Math.round(base.opacity * 10) / 10,
    lineWidth: Math.round(modifiers.lineWidth || base.lineWidth),
    key: [base.key, modifiers.lineWidth].filter(Boolean).join("")
  };
  var circleWidth = () => [3 / 64, 4 / 64];
  var lineWidth = (brush, current) => (brush.lineWidth || 10) * (current ? 0.85 : 1) / 64;
  function hiliteOf(shape) {
    const hilite = shape.modifiers?.hilite;
    return { key: hilite && `hilite-${hilite.replace("#", "")}`, color: hilite };
  }
  var opacity = (brush, current, pendingErase) => (brush.opacity || 1) * (pendingErase ? 0.6 : current ? 0.9 : 1);
  var arrowMargin = (shorten) => (shorten ? 20 : 10) / 64;
  function pos2user(pos, bounds) {
    const xScale = Math.min(1, bounds.width / bounds.height);
    const yScale = Math.min(1, bounds.height / bounds.width);
    return [(pos[0] - 3.5) * xScale, (3.5 - pos[1]) * yScale];
  }
  function filterBox(from, to) {
    const box = {
      from: [Math.floor(Math.min(from[0], to[0])), Math.floor(Math.min(from[1], to[1]))],
      to: [Math.ceil(Math.max(from[0], to[0])), Math.ceil(Math.max(from[1], to[1]))]
    };
    return setAttributes(createElement2("rect"), {
      x: box.from[0],
      y: box.from[1],
      width: box.to[0] - box.from[0],
      height: box.to[1] - box.from[1],
      fill: "none",
      stroke: "none"
    });
  }
  var angleToSlot = (angle) => mod(Math.round(angle * 8 / Math.PI), 16);
  var moveAngle = (from, to) => Math.atan2(to[1] - from[1], to[0] - from[0]) + Math.PI;
  var dist = (from, to) => Math.sqrt([from[0] - to[0], from[1] - to[1]].reduce((acc, x) => acc + x * x, 0));
  function labelCoords(from, to, slots) {
    let mag = dist(from, to);
    const angle = moveAngle(from, to);
    if (slots) {
      mag -= 33 / 64;
      if (anyTwoCloserThan90Degrees(slots)) {
        mag -= 10 / 64;
        const slot = angleToSlot(angle);
        if (slot & 1 && [-1, 1].some((s) => slots.has(rotateAngleSlot(slot, s))))
          mag -= 0.4;
      }
    }
    return [from[0] - Math.cos(angle) * mag, from[1] - Math.sin(angle) * mag].map((c) => c + 0.5);
  }

  // node_modules/@lichess-org/chessground/dist/wrap.js
  function renderWrap(element, s) {
    element.innerHTML = "";
    element.classList.add("cg-wrap");
    for (const c of colors)
      element.classList.toggle("orientation-" + c, s.orientation === c);
    element.classList.toggle("manipulable", !s.viewOnly);
    const container = createEl("cg-container");
    element.appendChild(container);
    const board = createEl("cg-board");
    container.appendChild(board);
    let shapesBelow;
    let shapes;
    let customBelow;
    let custom;
    let autoPieces;
    if (s.drawable.visible) {
      [shapesBelow, shapes] = ["cg-shapes-below", "cg-shapes"].map((cls) => svgContainer(cls, true));
      [customBelow, custom] = ["cg-custom-below", "cg-custom-svgs"].map((cls) => svgContainer(cls, false));
      autoPieces = createEl("cg-auto-pieces");
      container.appendChild(shapesBelow);
      container.appendChild(customBelow);
      container.appendChild(shapes);
      container.appendChild(custom);
      container.appendChild(autoPieces);
    }
    if (s.coordinates) {
      const orientClass = s.orientation === "black" ? " black" : "";
      const ranksPositionClass = s.ranksPosition === "left" ? " left" : "";
      if (s.coordinatesOnSquares) {
        const rankN = s.orientation === "white" ? (i) => i + 1 : (i) => 8 - i;
        files.forEach((f, i) => container.appendChild(renderCoords(ranks.map((r) => f + r), "squares rank" + rankN(i) + orientClass + ranksPositionClass, i % 2 === 0 ? "black" : "white")));
      } else {
        container.appendChild(renderCoords(ranks, "ranks" + orientClass + ranksPositionClass, s.ranksPosition === "right" === (s.orientation === "white") ? "white" : "black"));
        container.appendChild(renderCoords(files, "files" + orientClass, opposite(s.orientation)));
      }
    }
    let ghost;
    if (!s.viewOnly && s.draggable.enabled && s.draggable.showGhost) {
      ghost = createEl("piece", "ghost");
      setVisible(ghost, false);
      container.appendChild(ghost);
    }
    return { board, container, wrap: element, ghost, shapes, shapesBelow, custom, customBelow, autoPieces };
  }
  function svgContainer(cls, isShapes) {
    const svg = setAttributes(createElement2("svg"), {
      class: cls,
      viewBox: isShapes ? "-4 -4 8 8" : "-3.5 -3.5 8 8",
      preserveAspectRatio: "xMidYMid slice",
      style: "color-scheme:light only"
    });
    if (isShapes)
      svg.appendChild(createDefs());
    svg.appendChild(createElement2("g"));
    return svg;
  }
  function renderCoords(elems, className, firstColor) {
    const el = createEl("coords", className);
    let f;
    elems.forEach((elem, i) => {
      const light = i % 2 === (firstColor === "white" ? 0 : 1);
      f = createEl("coord", `coord-${light ? "light" : "dark"}`);
      f.textContent = elem;
      el.appendChild(f);
    });
    return el;
  }

  // node_modules/@lichess-org/chessground/dist/chessground.js
  function Chessground(element, config) {
    const maybeState = defaults2();
    configure(maybeState, config || {});
    function redrawAll() {
      const prevUnbind = "dom" in maybeState ? maybeState.dom.unbind : void 0;
      const elements = renderWrap(element, maybeState), bounds = memo(() => elements.board.getBoundingClientRect()), redrawNow = (skipSvg) => {
        render3(state);
        if (elements.autoPieces)
          render2(state, elements.autoPieces);
        if (!skipSvg && elements.shapes)
          renderSvg(state, elements);
      }, onResize = () => {
        updateBounds(state);
        renderResized2(state);
        if (elements.autoPieces)
          renderResized(state);
      };
      const state = maybeState;
      state.dom = {
        elements,
        bounds,
        redraw: debounceRedraw(redrawNow),
        redrawNow,
        unbind: prevUnbind
      };
      state.drawable.prevSvgHash = "";
      updateBounds(state);
      redrawNow(false);
      bindBoard(state);
      if (!prevUnbind)
        state.dom.unbind = bindDocument(state, onResize);
      state.events.insert?.(elements);
      return state;
    }
    return start3(redrawAll(), redrawAll);
  }
  function debounceRedraw(redrawNow) {
    let redrawing = false;
    return () => {
      if (redrawing)
        return;
      redrawing = true;
      requestAnimationFrame(() => {
        redrawNow();
        redrawing = false;
      });
    };
  }

  // node_modules/@lichess-org/pgn-viewer/dist/events.js
  function stepwiseScroll(inner) {
    let scrollTotal = 0;
    return (e) => {
      scrollTotal += e.deltaY * (e.deltaMode ? 40 : 1);
      if (Math.abs(scrollTotal) >= 4) {
        inner(e, true);
        scrollTotal = 0;
      } else {
        inner(e, false);
      }
    };
  }
  function eventRepeater(action, e) {
    const repeat = () => {
      action();
      delay = Math.max(100, delay - delay / 15);
      timeout = setTimeout(repeat, delay);
    };
    let delay = 350;
    let timeout = setTimeout(repeat, 500);
    action();
    const eventName = e.type === "touchstart" ? "touchend" : "mouseup";
    document.addEventListener(eventName, () => clearTimeout(timeout), { once: true });
  }
  var suppressKeyNavOn = (e) => e.altKey || e.ctrlKey || e.shiftKey || e.metaKey || document.activeElement instanceof HTMLInputElement || document.activeElement instanceof HTMLTextAreaElement;
  var onKeyDown = (ctrl) => (e) => {
    if (!suppressKeyNavOn(e)) {
      if (e.key === "ArrowLeft")
        ctrl.goTo("prev");
      else if (e.key === "ArrowRight")
        ctrl.goTo("next");
      else if (e.key === "f")
        ctrl.flip();
    }
  };

  // node_modules/@lichess-org/pgn-viewer/dist/view/util.js
  function bindMobileMousedown(el, f, redraw) {
    for (const mousedownEvent of ["touchstart", "mousedown"]) {
      el.addEventListener(mousedownEvent, (e) => {
        f(e);
        e.preventDefault();
        if (redraw)
          redraw();
      }, { passive: false });
    }
  }
  var bind = (eventName, f, redraw, passive = true) => onInsert((el) => el.addEventListener(eventName, (e) => {
    const res = f(e);
    if (res === false)
      e.preventDefault();
    redraw === null || redraw === void 0 ? void 0 : redraw();
    return res;
  }, { passive }));
  function onInsert(f) {
    return {
      insert: (vnode2) => f(vnode2.elm)
    };
  }
  var clockContent = (seconds) => {
    if (!seconds && seconds !== 0)
      return ["-"];
    const date = new Date(seconds * 1e3), sep = ":", baseStr = pad2(date.getUTCMinutes()) + sep + pad2(date.getUTCSeconds());
    return seconds >= 3600 ? [Math.floor(seconds / 3600) + sep + baseStr] : [baseStr];
  };
  var pad2 = (num) => (num < 10 ? "0" : "") + num;
  var formatSquareForScreenReader = (translate3, file, rank, piece) => {
    const square = `${file.toUpperCase()}${rank}`;
    if (!piece)
      return `${square} ${translate3("aria.empty")}`;
    const pieceName = translate3(`aria.piece.${piece.role}`);
    return `${square} ${translate3(`aria.${piece.color}`)} ${pieceName}`;
  };
  var formatMoveForScreenReader = (san, nags, translate3) => {
    let formatted = translate3 ? transSanToWords(san, translate3) : san;
    if (nags && nags.length > 0) {
      const annotations = nags.map((nag) => {
        var _a;
        return (_a = glyphs[nag]) === null || _a === void 0 ? void 0 : _a.name;
      }).filter(Boolean).join(", ");
      if (annotations) {
        formatted += `, ${annotations}`;
      }
    }
    return formatted;
  };
  var transSanToWords = (san, translate3) => san.split("").map((c) => {
    if (c === "x")
      return translate3("san.takes");
    if (c === "+")
      return translate3("san.check");
    if (c === "#")
      return translate3("san.checkmate");
    if (c === "=")
      return translate3("san.promotesTo");
    if (c === "@")
      return translate3("san.droppedOn");
    const code = c.charCodeAt(0);
    if (code > 48 && code < 58)
      return c;
    if (code > 96 && code < 105)
      return c.toUpperCase();
    if (c === "K")
      return translate3("aria.piece.king");
    if (c === "Q")
      return translate3("aria.piece.queen");
    if (c === "R")
      return translate3("aria.piece.rook");
    if (c === "B")
      return translate3("aria.piece.bishop");
    if (c === "N")
      return translate3("aria.piece.knight");
    if (c === "O")
      return "O";
    return c;
  }).join(" ").replace("O - O - O", translate3("san.longCastling")).replace("O - O", translate3("san.shortCastling"));

  // node_modules/@lichess-org/pgn-viewer/dist/view/accessibleBoard.js
  var renderAccessibleBoard = (ctrl) => {
    const flipped = ctrl.flipped;
    return h("div.lpv__sr-only", {
      attrs: {
        role: "grid",
        "aria-label": ctrl.translate("aria.accessibleChessboard"),
        "aria-hidden": "false"
      }
    }, renderBoardRows(ctrl, flipped));
  };
  var renderBoardRows = (ctrl, flipped) => {
    var _a;
    var _b;
    const pieces = (_b = (_a = ctrl.ground) === null || _a === void 0 ? void 0 : _a.state.pieces) !== null && _b !== void 0 ? _b : read(ctrl.curData().fen);
    const orderedRanks = flipped ? ranks : invRanks;
    const orderedFiles = flipped ? [...files].reverse() : files;
    return orderedRanks.map((rank) => h("div", {
      attrs: {
        role: "row"
      }
    }, orderedFiles.map((file) => {
      const squareKey = `${file}${rank}`;
      const piece = pieces.get(squareKey);
      return renderSquare(ctrl.translate, file, rank, piece);
    })));
  };
  var renderSquare = (translate3, file, rank, piece) => {
    const ariaLabel = formatSquareForScreenReader(translate3, file, rank, piece);
    return h("span", {
      attrs: {
        role: "gridcell",
        "aria-label": ariaLabel
      }
    }, ariaLabel);
  };

  // node_modules/@lichess-org/pgn-viewer/dist/view/aria.js
  var ariaHidden = { "aria-hidden": true };
  var presentation = { role: "presentation", "aria-hidden": "true" };
  var renderAriaAnnouncement = (ctrl) => {
    const data = ctrl.curData();
    if (!isMoveData(data))
      return "";
    const moveNumber = Math.ceil(data.ply / 2);
    const color = data.ply % 2 === 1 ? "white" : "black";
    const san = data.san;
    let announcement = ctrl.translate("aria.move", moveNumber.toString(), ctrl.translate(`aria.${color}`), formatMoveForScreenReader(san, data.nags, ctrl.translate));
    const clock = data.clocks && data.clocks[color === "white" ? "white" : "black"];
    if (clock !== void 0 && ctrl.opts.showClocks) {
      const clockTime = clockContent(clock).join("");
      if (clockTime !== "-") {
        announcement += ", " + ctrl.translate("aria.remaining", clockTime);
      }
    }
    const comments = data.comments.join(" ").trim();
    if (comments) {
      announcement += `. ${comments}`;
    }
    return announcement;
  };
  var renderRootAriaLabel = (ctrl) => {
    const game = ctrl.game;
    const formatPlayer = (player) => {
      var _a;
      let playerInfo = (_a = player.name) !== null && _a !== void 0 ? _a : ctrl.translate("aria.unknownPlayer");
      if (player.title) {
        playerInfo = `${player.title} ${playerInfo}`;
      }
      if (player.rating) {
        playerInfo = `${playerInfo}, ${ctrl.translate("aria.rated", player.rating.toString())}`;
      }
      return playerInfo;
    };
    const formatResult = (result2) => {
      if (!result2 || result2 === "*")
        return ctrl.translate("aria.gameInProgress");
      if (result2 === "1-0")
        return ctrl.translate("aria.whiteWins");
      if (result2 === "0-1")
        return ctrl.translate("aria.blackWins");
      if (result2 === "1/2-1/2")
        return ctrl.translate("aria.draw");
      return result2;
    };
    const whiteName = formatPlayer(game.players.white);
    const blackName = formatPlayer(game.players.black);
    const result = formatResult(game.metadata.result);
    return ctrl.translate("aria.chessGameBetween", whiteName, blackName, result);
  };

  // node_modules/@lichess-org/pgn-viewer/dist/view/menu.js
  var renderMenu = (ctrl) => {
    var _a, _b, _c;
    var _d;
    return h("div.lpv__menu.lpv__pane", {
      attrs: {
        role: "menu",
        "aria-label": (_d = ctrl.translate("menu")) !== null && _d !== void 0 ? _d : "Menu"
      },
      hook: {
        insert: (vnode2) => {
          const menuEl = vnode2.elm;
          const firstItem = menuEl.querySelector('[role="menuitem"]');
          firstItem === null || firstItem === void 0 ? void 0 : firstItem.focus();
          setupMenuKeyboard(ctrl, menuEl);
        }
      }
    }, [
      h("button.lpv__menu__entry.lpv__menu__flip.lpv__fbt", {
        attrs: { role: "menuitem" },
        hook: bind("click", ctrl.flip)
      }, ctrl.translate("flipTheBoard")),
      ((_a = ctrl.opts.menu.analysisBoard) === null || _a === void 0 ? void 0 : _a.enabled) ? h("a.lpv__menu__entry.lpv__menu__analysis.lpv__fbt", {
        attrs: {
          role: "menuitem",
          href: ctrl.analysisUrl(false),
          target: "_blank",
          "aria-label": ctrl.translate("aria.linkOpensInNewTab", ctrl.translate("analysisBoard"))
        }
      }, ctrl.translate("analysisBoard")) : void 0,
      ((_b = ctrl.opts.menu.practiceWithComputer) === null || _b === void 0 ? void 0 : _b.enabled) ? h("a.lpv__menu__entry.lpv__menu__practice.lpv__fbt", {
        attrs: {
          role: "menuitem",
          href: ctrl.practiceUrl(),
          target: "_blank",
          "aria-label": ctrl.translate("aria.linkOpensInNewTab", ctrl.translate("practiceWithComputer"))
        }
      }, ctrl.translate("practiceWithComputer")) : void 0,
      ctrl.opts.menu.getPgn.enabled ? h("button.lpv__menu__entry.lpv__menu__pgn.lpv__fbt", {
        attrs: { role: "menuitem" },
        hook: bind("click", ctrl.togglePgn)
      }, ctrl.translate("getPgn")) : void 0,
      !ctrl.game.metadata.isLichess || !((_c = ctrl.opts.menu.analysisBoard) === null || _c === void 0 ? void 0 : _c.enabled) ? renderExternalLink(ctrl) : void 0
    ]);
  };
  var renderExternalLink = (ctrl) => {
    const link = ctrl.game.metadata.externalLink;
    const linkText = ctrl.translate(ctrl.game.metadata.isLichess ? "viewOnLichess" : "viewOnSite");
    return link && h("a.lpv__menu__entry.lpv__fbt", {
      attrs: {
        role: "menuitem",
        href: link,
        target: "_blank",
        "aria-label": ctrl.translate("aria.linkOpensInNewTab", linkText)
      }
    }, linkText);
  };
  var renderControls = (ctrl) => h("div.lpv__controls", {
    attrs: {
      role: "navigation",
      "aria-label": ctrl.translate("aria.navigationControls")
    }
  }, [
    ctrl.pane === "board" ? void 0 : dirButton(ctrl, "first", "step-backward"),
    dirButton(ctrl, "prev", "left-open"),
    h("button.lpv__fbt.lpv__controls__menu.lpv__icon", {
      class: {
        active: ctrl.pane !== "board",
        "lpv__icon-ellipsis-vert": ctrl.pane === "board"
      },
      hook: {
        insert: (vnode2) => {
          const el = vnode2.elm;
          el.addEventListener("click", ctrl.toggleMenu);
          ctrl.menuButton = el;
        }
      },
      attrs: {
        "aria-label": ctrl.translate("menu"),
        "aria-expanded": String(ctrl.pane === "menu"),
        "aria-haspopup": "menu"
      }
    }, ctrl.pane === "board" ? void 0 : "X"),
    dirButton(ctrl, "next", "right-open"),
    ctrl.pane === "board" ? void 0 : dirButton(ctrl, "last", "step-forward")
  ]);
  var dirButton = (ctrl, to, icon) => {
    const isDisabled = ctrl.pane === "board" && !ctrl.canGoTo(to);
    return h(`button.lpv__controls__goto.lpv__controls__goto--${to}.lpv__fbt.lpv__icon.lpv__icon-${icon}`, {
      class: { disabled: isDisabled },
      hook: onInsert((el) => bindMobileMousedown(el, (e) => eventRepeater(() => ctrl.goTo(to), e))),
      attrs: {
        "aria-label": ctrl.translate(`aria.${to}`),
        "aria-disabled": String(isDisabled),
        disabled: isDisabled
      }
    });
  };
  var setupMenuKeyboard = (ctrl, menuEl) => {
    const handleMenuKeydown = (e) => {
      var _a;
      switch (e.key) {
        case "Enter":
        case " ":
          e.preventDefault();
          (_a = document.activeElement) === null || _a === void 0 ? void 0 : _a.click();
          break;
        case "Escape":
          e.preventDefault();
          ctrl.toggleMenu();
          break;
      }
    };
    menuEl.addEventListener("keydown", handleMenuKeydown);
  };

  // node_modules/@lichess-org/pgn-viewer/dist/view/player.js
  function renderPlayer(ctrl, side) {
    const color = side === "bottom" ? ctrl.orientation() : opposite2(ctrl.orientation());
    const player = ctrl.game.players[color];
    const personEls = [
      player.title ? h("span.lpv__player__title", player.title) : void 0,
      h("span.lpv__player__name", player.name),
      player.rating ? h("span.lpv__player__rating", ["(", player.rating, ")"]) : void 0
    ];
    return h(`div.lpv__player.lpv__player--${side}`, [
      player.isLichessUser && player.name ? h("a.lpv__player__person.ulpt.user-link", {
        attrs: {
          href: `${ctrl.opts.lichess}/@/${player.name}`,
          "aria-label": ctrl.translate("aria.viewProfileOnLichess", player.name)
        }
      }, personEls) : h("span.lpv__player__person", personEls),
      ctrl.opts.showClocks ? renderClock(ctrl, color) : void 0
    ]);
  }
  var renderClock = (ctrl, color) => {
    const move3 = ctrl.curData();
    const clock = move3.clocks && move3.clocks[color];
    return typeof clock === "undefined" ? void 0 : h("div.lpv__player__clock", {
      class: { active: color === move3.turn },
      attrs: {
        role: "timer",
        "aria-label": clockContent(clock).join("")
      }
    }, clockContent(clock));
  };

  // node_modules/@lichess-org/pgn-viewer/dist/view/side.js
  var renderMoves = (ctrl) => h("div.lpv__side", [
    h("div.lpv__moves", {
      attrs: {
        role: "complementary",
        "aria-label": ctrl.translate("aria.gameMoves")
      },
      hook: {
        insert: (vnode2) => {
          const el = vnode2.elm;
          if (!ctrl.path.empty())
            autoScroll(ctrl, el);
          el.addEventListener("click", (e) => {
            var _a;
            const path = (_a = e.target.closest("[data-path]")) === null || _a === void 0 ? void 0 : _a.getAttribute("data-path");
            if (path)
              ctrl.toPath(new Path(path));
          }, { passive: true });
        },
        postpatch: (_, vnode2) => {
          if (ctrl.autoScrollRequested) {
            autoScroll(ctrl, vnode2.elm);
            ctrl.autoScrollRequested = false;
          }
        }
      }
    }, [...ctrl.game.initial.comments.map(commentNode), ...makeMoveNodes(ctrl), ...renderResultComment(ctrl)])
  ]);
  var renderResultComment = (ctrl) => {
    const res = ctrl.game.metadata.result;
    return res && res !== "*" ? [
      h("comment.result", { attrs: { role: "note", "aria-label": ctrl.translate("aria.gameResult") } }, ctrl.game.metadata.result)
    ] : [];
  };
  var emptyMove = () => h("button.move.empty", { attrs: { "aria-hidden": "true", disabled: true } }, "...");
  var indexNode = (turn) => h("index", { attrs: presentation }, `${turn}.`);
  var commentNode = (comment) => h("comment", { attrs: { role: "note" } }, comment);
  var parenOpen = () => h("paren.open", { attrs: ariaHidden }, "(");
  var parenClose = () => h("paren.close", { attrs: ariaHidden }, ")");
  var moveTurn = (move3) => Math.floor((move3.ply - 1) / 2) + 1;
  var makeMoveNodes = (ctrl) => {
    const moveDom = renderMove(ctrl);
    const elms = [];
    let node, variations = ctrl.game.moves.children.slice(1);
    if (ctrl.game.initial.pos.turn === "black" && ctrl.game.mainline[0])
      elms.push(indexNode(ctrl.game.initial.pos.fullmoves), emptyMove());
    while (node = (node !== null && node !== void 0 ? node : ctrl.game.moves).children[0]) {
      const move3 = node.data;
      const oddMove = move3.ply % 2 === 1;
      if (oddMove)
        elms.push(indexNode(moveTurn(move3)));
      elms.push(moveDom(move3));
      const addEmptyMove = oddMove && (variations.length || move3.comments.length) && node.children.length;
      if (addEmptyMove)
        elms.push(emptyMove());
      move3.comments.forEach((comment) => elms.push(commentNode(comment)));
      variations.forEach((variation) => elms.push(makeMainVariation(ctrl.translate, moveDom, variation)));
      if (addEmptyMove)
        elms.push(indexNode(moveTurn(move3)), emptyMove());
      variations = node.children.slice(1);
    }
    return elms;
  };
  var makeMainVariation = (translate3, moveDom, node) => h("variation", { attrs: { role: "group", "aria-label": translate3("aria.variation") } }, makeVariationMoves(moveDom, node));
  var makeVariationMoves = (moveDom, node) => {
    let elms = [];
    let variations = [];
    let firstMove = true;
    do {
      const move3 = node.data;
      move3.startingComments.forEach((comment) => elms.push(commentNode(comment)));
      if (firstMove && move3.ply % 2 === 0)
        elms.push(h("index", { attrs: presentation }, [moveTurn(move3), "..."]));
      if (move3.ply % 2 === 1)
        elms.push(h("index", { attrs: presentation }, [moveTurn(move3), "."]));
      elms.push(moveDom(move3));
      move3.comments.forEach((comment) => elms.push(commentNode(comment)));
      variations.forEach((variation) => {
        elms = [...elms, parenOpen(), ...makeVariationMoves(moveDom, variation), parenClose()];
      });
      variations = node.children.slice(1);
      node = node.children[0];
      firstMove = false;
    } while (node);
    return elms;
  };
  var renderMove = (ctrl) => (move3) => h("button.move", {
    class: {
      current: ctrl.path.equals(move3.path),
      ancestor: ctrl.path.contains(move3.path),
      good: move3.nags.includes(1),
      mistake: move3.nags.includes(2),
      brilliant: move3.nags.includes(3),
      blunder: move3.nags.includes(4),
      interesting: move3.nags.includes(5),
      inaccuracy: move3.nags.includes(6)
    },
    attrs: {
      "data-path": move3.path.path,
      role: "button",
      "aria-label": ctrl.translate("aria.move", Math.ceil(move3.ply / 2).toString(), ctrl.translate(`aria.${move3.ply % 2 === 1 ? "white" : "black"}`), formatMoveForScreenReader(move3.san, move3.nags, ctrl.translate))
    }
  }, [
    move3.san,
    ...move3.nags.map(renderNag),
    ...ctrl.opts.showRepetitions ? [renderRepetition(move3.repetition)] : []
  ]);
  var autoScroll = (ctrl, cont) => {
    const target = cont.querySelector(".current");
    if (!target) {
      cont.scrollTop = ctrl.path.empty() ? 0 : 99999;
      return;
    }
    cont.scrollTop = target.offsetTop - cont.offsetHeight / 2 + target.offsetHeight;
  };

  // node_modules/@lichess-org/pgn-viewer/dist/view/main.js
  function view(ctrl) {
    const opts = ctrl.opts, staticClasses = `lpv.lpv--moves-${opts.showMoves}.lpv--controls-${opts.showControls}${opts.classes ? "." + opts.classes.replace(" ", ".") : ""}`;
    const showPlayers = opts.showPlayers === "auto" ? ctrl.game.hasPlayerName() : opts.showPlayers;
    return h(`div.${staticClasses}`, {
      class: {
        "lpv--menu": ctrl.pane !== "board",
        "lpv--players": showPlayers
      },
      attrs: {
        role: "region",
        tabindex: 0,
        "aria-label": renderRootAriaLabel(ctrl)
      },
      hook: onInsert((el) => {
        ctrl.setGround(Chessground(el.querySelector(".cg-wrap"), makeConfig(ctrl, el)));
        if (opts.keyboardToMove)
          el.addEventListener("keydown", onKeyDown(ctrl));
      })
    }, [
      h("div.lpv__sr-only", {
        attrs: { "aria-live": "polite", "aria-atomic": "true" }
      }, renderAriaAnnouncement(ctrl)),
      renderAccessibleBoard(ctrl),
      showPlayers ? renderPlayer(ctrl, "top") : void 0,
      renderBoard(ctrl),
      showPlayers ? renderPlayer(ctrl, "bottom") : void 0,
      opts.showControls ? renderControls(ctrl) : void 0,
      opts.showMoves ? renderMoves(ctrl) : void 0,
      ctrl.pane === "menu" ? renderMenu(ctrl) : ctrl.pane === "pgn" ? renderPgnPane(ctrl) : void 0
    ]);
  }
  var renderBoard = (ctrl) => h("div.lpv__board", {
    attrs: ariaHidden,
    hook: onInsert((el) => {
      el.addEventListener("click", ctrl.focus);
      if (ctrl.opts.scrollToMove && !("ontouchstart" in window))
        el.addEventListener("wheel", stepwiseScroll((e, scroll) => {
          e.preventDefault();
          if (e.deltaY > 0 && scroll)
            ctrl.goTo("next", false);
          else if (e.deltaY < 0 && scroll)
            ctrl.goTo("prev", false);
        }));
    })
  }, h("div.cg-wrap"));
  var renderPgnPane = (ctrl) => {
    var _a;
    const blob = new Blob([ctrl.opts.pgn], { type: "text/plain" });
    return h("div.lpv__pgn.lpv__pane", [
      h("a.lpv__pgn__download.lpv__fbt", {
        attrs: {
          href: window.URL.createObjectURL(blob),
          download: (_a = ctrl.opts.menu.getPgn.fileName) !== null && _a !== void 0 ? _a : `${ctrl.game.title()}.pgn`
        }
      }, ctrl.translate("download")),
      h("textarea.lpv__pgn__text", ctrl.opts.pgn)
    ]);
  };
  var makeConfig = (ctrl, rootEl) => ({
    viewOnly: !ctrl.opts.drawArrows,
    addDimensionsCssVarsTo: rootEl,
    drawable: {
      enabled: ctrl.opts.drawArrows,
      visible: true
    },
    disableContextMenu: ctrl.opts.drawArrows,
    ...ctrl.opts.chessground,
    movable: {
      free: false
    },
    draggable: {
      enabled: false
    },
    selectable: {
      enabled: false
    },
    ...ctrl.cgState()
  });

  // node_modules/@lichess-org/pgn-viewer/dist/main.js
  function start4(element, cfg) {
    const patch = init([classModule, attributesModule]);
    const opts = Config(element, cfg);
    const ctrl = new PgnViewer(opts, redraw);
    const blueprint = view(ctrl);
    element.innerHTML = "";
    let vnode2 = patch(element, blueprint);
    ctrl.div = vnode2.elm;
    function redraw() {
      vnode2 = patch(vnode2, view(ctrl));
    }
    return ctrl;
  }
  return __toCommonJS(main_exports);
})();

if (typeof exports !== 'undefined') {
    exports.__esModule = true;
    exports.default = LichessPgnViewer;
}
if (typeof window !== 'undefined') {
    window.LichessPgnViewer = LichessPgnViewer;
}
