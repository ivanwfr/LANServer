//┌────────────────────────────────────────────────────────────────────────────┐
//│ js_MODEL.js      ● $APROJECTS/LANServer/SERVER      ● _TAG (261224:23h:39) │
//└────────────────────────────────────────────────────────────────────────────┘
// DOC {{{
// SKELETON FOR SERVER/scripts/js_NOTES.js
//}}}
// ⚠ IMPORT {{{

/* eslint-disable no-unused-vars */
/* eslint-disable object-shorthand */

/* exported MODEL       */
/* globals  BUS         */
/* globals  js_log      */
import {    BUS         } from "./js_BUS.js"
import {    js_log      } from "./js_log.js"

//}}}
let MODEL   = (function() {
// ⚠ INTERN log {{{
const MODULE = "%c🟤MODEL\t\t● ";
let log_this = false;
let tag_this = false || log_this;
//{{{
/* eslint-disable no-unused-vars */

js_log.register({ module_name: "MODEL"
                , module_num : 1
                , log_this_fn: (state) => log_this = state
                , tag_this_fn: (state) => tag_this = state });

let log                                        = js_log.log;
let console_clear                              = js_log.console_clear;

let ellipsis                                   = js_log.ellipsis;
let get_src_link                               = js_log.get_src_link;

let lbB                                        = js_log.lbB;

let b_X                                        = js_log.b_X;
let lbX                                        = js_log.lbX;
let lfX                                        = js_log.lfX;
let [b_0,b_1,b_2,b_3,b_4,b_5,b_6 ,b_7,b_8,b_9] = js_log.b_X;
let [lb0,lb1,lb2,lb3,lb4,lb5,lb6 ,lb7,lb8,lb9] = js_log.lbX;
let [lf0,lf1,lf2,lf3,lf4,lf5,lf6 ,lf7,lf8,lf9] = js_log.lfX;

let LBB = lbB+lf1+"; background-color: #630; border: 3px inset #A50;";
/* eslint-enable  no-unused-vars */
//}}}
//}}}
// ⚠ INTERN BUS EVENTS { {{
const {       N_ARRAY_DELETE_NOTE
      ,       N_FETCH_DOWNLOAD
      ,       N_FETCH_REQUEST_UPLOAD
      ,       VIEW_DELETE_NOTE_AT_INDEX // TODO
      ,       VIEW_ONCLICK_SAVE         // TODO
} = BUS.EVENTS;

//}} }
    /*● onload    ● load_saved_notes {{{*/
    let onload = function()
    {
// ⚠ log {{{
let caller = "onload";
if(tag_this || BUS.tag_this) log(MODULE  + caller              , LBB);
//}}}
        BUS.emit( N_FETCH_DOWNLOAD );
    };
    /*}}}*/
    /*● save    ● VIEW_ONCLICK_SAVE {{{*/
    let save    = function( payload )
    {
// ⚠ log {{{
let caller = "save";
if(tag_this) log(MODULE  + caller+"(payload "+ JSON.stringify(payload) +")", LBB);
//}}}
        BUS.emit(VIEW_ONCLICK_SAVE, payload);                                       // payload ["type", "index", "content" ]
    };
    /*}}}*/
    /*● remove  ● VIEW_DELETE_NOTE_AT_INDEX {{{*/
    let remove  = function(payload)
    {
// ⚠ log {{{
let caller = "remove";
if(tag_this) log(MODULE  + caller+"(payload "+ JSON.stringify(payload) +")", LBB);
//}}}
        // MODEL responsibility ● VIEW has nothing to do with this action
        BUS.emit(N_ARRAY_DELETE_NOTE, payload);                                             // payload: ["index" ]
        BUS.emit(VIEW_DELETE_NOTE_AT_INDEX, payload);                                       // payload: ["index" ]
        BUS.emit(N_FETCH_REQUEST_UPLOAD,{ reason: "Note #"+(payload.index+1)+" DELETED" }); // payload: ["reason"]
    };
    /*}}}*/
// ⚠ PUBLIC {{{
    return { name: "MODEL"
        ,    onload
        ,    save
        ,    remove
    };
//}}}
})();
// ⚠ EXPORT MODEL {{{
export { MODEL }; /* eslint-disable-line no-unused-expressions, semi, no-extra-semi */
window . MODEL = MODEL;
//}}}
/* //FIXME

:grep -w 'MODEL.remove'
:grep -w 'MODEL.save'
:grep -w 'BUS.*(emit\|on).*CNTRL_DELETE_NOTE'

:grep -w 'BUS.*(emit\|on).*VIEW_DELETE_NOTE_AT_INDEX'
:grep -w 'BUS.*(emit\|on).*VIEW_ONCLICK_SAVE'
:grep -w 'BUS.*(emit\|on).*CNTRL_SAVE_NOTE'

MODEL.remove({ index: 5 })
MODEL.save  ({ type: "console" , index: -1  , content:"Saved-Note-Content"})
*/
