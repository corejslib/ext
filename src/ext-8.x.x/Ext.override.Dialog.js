Ext.define( null, {
    "override": "Ext.Dialog",

    "config": {
        "closable": true,
        "draggable": false,
        "maskTapHandler": "close",
    },

    handleFocus ( e ) {

        // do not handle focus on froala editor click
        if ( e.target.classList.contains( "fr-element" ) ) return;

        this.callParent( arguments );
    },

    updateClosable ( closable ) {
        this.callParent( arguments );

        // ESC
        this.setKeyMapEnabled( closable );

        // mask tap
        this.setMaskTapHandler( closable
            ? this.getInitialConfig( "maskTapHandler" )
            : null );
    },
} );
