//┌────────────────────────────────────────────────────────────────────────────┐
//│ js_store.js      ● $APROJECTS/LANServer/SERVER      ● _TAG (261207:02h:18) │
//└────────────────────────────────────────────────────────────────────────────┘
/*{{{*/
/*}}}*/
let js_store = (function()
{
//┌────────────────────────────────────────────────────────────────────────────┐
//│ ● set ● get ● del
//└────────────────────────────────────────────────────────────────────────────┘
//{{{
/* eslint-disable no-empty       */
/* eslint-disable no-unused-vars */
let setItem = function(key, val) {          try { if(val)  localStorage.setItem   (key,val); else localStorage.removeItem(key); } catch(ex) {} return val; };
let getItem = function(key     ) { let val; try {    val = localStorage.getItem   (key    );                                    } catch(ex) {} return val; };
let delItem = function(key     ) {          try { /*...*/  localStorage.removeItem(key    );                                    } catch(ex) {}             };
/* eslint-enable  no-unused-vars */
/* eslint-enable  no-empty       */
//}}}

//┌────────────────────────────────────────────────────────────────────────────┐
//│ Page title or URL signature                                                │
//└────────────────────────────────────────────────────────────────────────────┘
/*  get_page_key {{{*/
let     page_prefix = "";
let get_page_key = function(key)
{
    if( key.startsWith("site.") ) return key;
    if(!page_prefix )
    {
        /* FROM PAGE TITLE */
        let title = document.querySelector("TITLE");
        if( title ) {
            page_prefix
                = title.textContent
                .  replace(/.*● */g,  "")
                .  replace(/\s/g   , "_")
            ;
        }

        /* FROM LOCATION */
        else {
            page_prefix
                = document.URL.replace(/(.*\/)|(\..*)/g,"");
        }

    }
    return page_prefix +"."+ key;
};
/*}}}*/
/*_ get_page_storage_key ● get_page_fileName {{{*/
/*{{{*/
let parsed_location_href;
/*}}}*/
let get_page_storage_key = function()
{
    if(   !parsed_location_href ) parse_location_href();
    return parsed_location_href.page_storage_key;
};
let get_page_fileName = function()
{
    if(   !parsed_location_href ) parse_location_href();
    return parsed_location_href.fileName;
};

let parse_location_href = function()
{
    let matches
        = location.href
        .  match(/(^.*\/\/[^\/]*)\/(.*)\/([^\?]*)(.*)/ ,  "");
    //┌───────────▲────────────────▲─────▲─────────────────────────────────────┐
    //│          [1]              [2]   [3]     [4]                            │
    //│           |                |     |     (path_fragment)                 │
    //│           |                |     (js_CNTRL.js)                         │
    //│           |                (APROJECTS_USR_SERVER_scripts/js_CNTRL.js   │
    //│           (https://192.168.1.14:447)=[1]                               │
    //└────────────────────────────────────────────────────────────────────────┘
    let baseName         = matches[1].replace(/\W+/g, "_");
    let pathName         = matches[2].replace(/\W+/g, "_");
    let fileName         = matches[3].replace(/\W+/g, "_");
    let path_fragment    = matches[4]; /* eslint-disable-line no-unused-vars */
    let page_storage_key = (pathName+"__"+fileName);

/*{{{*/
//console.log("◯ baseName         \t\t["+ baseName          +"]\n"
//           +"◯ pathName         \t\t["+ pathName          +"]\n"
//           +"◯ fileName         \t\t["+ fileName          +"]\n"
//           +"◯ path_fragment    \t\t["+ path_fragment     +"]\n"
//           +"◯ page_storage_key \t\t["+ page_storage_key  +"]\n");
/*}}}*/

    parsed_location_href = { baseName , pathName , fileName , page_storage_key };
};
/*}}}*/

//┌────────────────────────────────────────────────────────────────────────────┐
//│ Safe get array
//└────────────────────────────────────────────────────────────────────────────┘
/*_ getArray {{{*/
let getArray = function(key)
{
    let val = localStorage.getItem( key );
    if(!val) return [];

    try {
        let parsed = JSON.parse( val );
        return Array.isArray( parsed ) ? parsed : [];
    }
    catch( err ) /* eslint-disable-line no-unused-vars */
    {
//console.log("🔴  getArray("+key+"): invalid localStorage value:", key, err);

        delItem( get_page_key(key) );
        return [];
    }
};
/*}}}*/

/* PUBLIC {{{*/
return {  name : "js_store"

    ,     localStorage_setItem  : (key, val) => setItem (get_page_key( key ), val)
    ,     localStorage_getItem  : (key     ) => getItem (get_page_key( key )     )
    ,     localStorage_delItem  : (key     ) => delItem (get_page_key( key )     )
    ,     localStorage_getArray : (key     ) => getArray(get_page_key( key )     )

    ,     get_page_fileName
    ,     get_page_storage_key
    ,     parse_location_href

};
/*}}}*/
})();
// ⚠ EXPORT {{{
export { js_store }; /* eslint-disable-line no-unused-expressions, semi, no-extra-semi */
window . js_store = js_store;
//}}}
