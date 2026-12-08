//┌────────────────────────────────────────────────────────────────────────────┐
//│ js_MODEL.js      ● $APROJECTS/LANServer/SERVER      ● _TAG (261207:22h:01) │
//└────────────────────────────────────────────────────────────────────────────┘
// DOC {{{
// SKELETON FOR SERVER/scripts/js_NOTES.js
//}}}
// ⚠ IMPORT {{{

/* eslint-disable no-unused-vars */
/* eslint-disable object-shorthand */

/* exported MODEL       */
/* globals  CNTRL       */
/* globals  N_FETCH     */
/* globals  N_PROXY     */
/* globals  js_log      */
import {    N_FETCH     } from "./js_NOTES.js"  // (1)
import {    N_PROXY     } from "./js_NOTES.js"  // get_nArray
import {    js_log      } from "./js_log.js"

// (1) load_saved_notes
//     onclick_SAVE
//     note_4_onclick_check
//     note_5_onclick_edit_text_index
//     note_6_onclick_delete
//}}}
let MODEL   = (function() {
// ⚠ INTERN log {{{
const MODULE = "%c🟤MODEL\t\t● ";
let log_this = false;
let tag_this = false || log_this;
//{{{
/* eslint-disable no-unused-vars */

js_log.register( { module_name : "MODEL"
                 , module_num  : 1
                 , log_this_fn : (state) => log_this = state
                 , tag_this_fn : (state) => tag_this = state } );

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
    /*● onload    ● N_FETCH.load_saved_notes {{{*/
    let onload = function()
    {
// ⚠ log {{{
let caller = "onload";
if(tag_this) log(MODULE  + caller              , LBB);
//}}}
        let promise = N_FETCH.load_saved_notes();
// ⚠ log {{{
if(log_this) log("promise:", promise);
//}}}
        return promise;
    };
    /*}}}*/
    /*● save    ● N_PROXY.onclick_SAVE {{{*/
    let save    = function( payload )
    {
// ⚠ log {{{
let caller = "save";
if(tag_this) log(MODULE  + caller+"(payload "+ JSON.stringify(payload) +")", LBB);
//}}}
        N_PROXY.onclick_SAVE( payload );
    };
    /*}}}*/
    /*● check   ● N_PROXY.note_4_onclick_check {{{*/
    let check = function(e, noteId)
    {
// ⚠ log {{{
let caller = "check";
if(tag_this) log(MODULE  + caller+"(noteId "+noteId+")"                     , LBB);
//}}}
        let promise = N_PROXY.note_4_onclick_check(e, noteId);
// ⚠ log {{{
if(log_this) log("promise:", promise);
//}}}
    };
    /*}}}*/
    /*● edit    ● N_PROXY.note_5_onclick_edit {{{*/
    let edit    = function( noteId )
    {
// ⚠ log {{{
let caller = "edit";
if(tag_this) log(MODULE  + caller+"(noteId "+ noteId+")"   , LBB);
//}}}
        let index  = parseInt( noteId );
        let nArray = N_PROXY.get_nArray();
        N_PROXY.note_5_onclick_edit_text_index(nArray[index].text, index);
    };
    /*}}}*/
    /*● remove  ● N_PROXY.note_6_onclick_delete {{{*/
    let remove  = function( noteId )
    {
// ⚠ log {{{
let caller = "remove";
if(tag_this) log(MODULE  + caller+"(noteId "+ noteId+")", LBB);
//}}}
        N_PROXY.note_6_onclick_delete({}, noteId );
    };
    /*}}}*/
// ⚠ PUBLIC {{{
    return { name: "MODEL"
        ,    edit
        //┌────────────────────────────────────────────────────────────────────┐
        ,    save
        //│  CNTRL.SM_STATE1_IDLE ← BUS.on(VIEW_SAVE_NOTE, js_CNTRL_on_EVENT2_SAVE_NOTE);
        //└────────────────────────────────────────────────────────────────────┘
        ,    remove

        //┌────────────────────────────────────────────────────────────────────┐
        //│ MVC MIGRATION
        //└────────────────────────────────────────────────────────────────────┘
        , onload
        , check
    };
//}}}
})();
export { MODEL }; /* eslint-disable-line no-unused-expressions, semi, no-extra-semi */
window . MODEL = MODEL;
