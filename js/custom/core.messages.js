// Popup messages
//-----------------------------------------------------------------
jQuery(document).ready(function(){
	"use strict";

	Jacquespa_STORAGE['message_callback'] = null;
	Jacquespa_STORAGE['message_timeout'] = 5000;

	jQuery('body').on('click', '#Jacquespa_modal_bg,.Jacquespa_message .Jacquespa_message_close', function (e) {
		"use strict";
		Jacquespa_message_destroy();
		if (Jacquespa_STORAGE['message_callback']) {
			Jacquespa_STORAGE['message_callback'](0);
			Jacquespa_STORAGE['message_callback'] = null;
		}
		e.preventDefault();
		return false;
	});
});


// Warning
function Jacquespa_message_warning(msg) {
	"use strict";
	var hdr  = arguments[1] ? arguments[1] : '';
	var icon = arguments[2] ? arguments[2] : 'cancel';
	var delay = arguments[3] ? arguments[3] : Jacquespa_STORAGE['message_timeout'];
	return Jacquespa_message({
		msg: msg,
		hdr: hdr,
		icon: icon,
		type: 'warning',
		delay: delay,
		buttons: [],
		callback: null
	});
}

// Success
function Jacquespa_message_success(msg) {
	"use strict";
	var hdr  = arguments[1] ? arguments[1] : '';
	var icon = arguments[2] ? arguments[2] : 'check';
	var delay = arguments[3] ? arguments[3] : Jacquespa_STORAGE['message_timeout'];
	return Jacquespa_message({
		msg: msg,
		hdr: hdr,
		icon: icon,
		type: 'success',
		delay: delay,
		buttons: [],
		callback: null
	});
}

// Info
function Jacquespa_message_info(msg) {
	"use strict";
	var hdr  = arguments[1] ? arguments[1] : '';
	var icon = arguments[2] ? arguments[2] : 'info';
	var delay = arguments[3] ? arguments[3] : Jacquespa_STORAGE['message_timeout'];
	return Jacquespa_message({
		msg: msg,
		hdr: hdr,
		icon: icon,
		type: 'info',
		delay: delay,
		buttons: [],
		callback: null
	});
}

// Regular
function Jacquespa_message_regular(msg) {
	"use strict";
	var hdr  = arguments[1] ? arguments[1] : '';
	var icon = arguments[2] ? arguments[2] : 'quote';
	var delay = arguments[3] ? arguments[3] : Jacquespa_STORAGE['message_timeout'];
	return Jacquespa_message({
		msg: msg,
		hdr: hdr,
		icon: icon,
		type: 'regular',
		delay: delay,
		buttons: [],
		callback: null
	});
}

// Confirm dialog
function Jacquespa_message_confirm(msg) {
	"use strict";
	var hdr  = arguments[1] ? arguments[1] : '';
	var callback = arguments[2] ? arguments[2] : null;
	return Jacquespa_message({
		msg: msg,
		hdr: hdr,
		icon: 'help',
		type: 'regular',
		delay: 0,
		buttons: ['Yes', 'No'],
		callback: callback
	});
}

// Modal dialog
function Jacquespa_message_dialog(content) {
	"use strict";
	var hdr  = arguments[1] ? arguments[1] : '';
	var init = arguments[2] ? arguments[2] : null;
	var callback = arguments[3] ? arguments[3] : null;
	return Jacquespa_message({
		msg: content,
		hdr: hdr,
		icon: '',
		type: 'regular',
		delay: 0,
		buttons: ['Apply', 'Cancel'],
		init: init,
		callback: callback
	});
}

// General message window
function Jacquespa_message(opt) {
	"use strict";
	var msg = opt.msg != undefined ? opt.msg : '';
	var hdr  = opt.hdr != undefined ? opt.hdr : '';
	var icon = opt.icon != undefined ? opt.icon : '';
	var type = opt.type != undefined ? opt.type : 'regular';
	var delay = opt.delay != undefined ? opt.delay : Jacquespa_STORAGE['message_timeout'];
	var buttons = opt.buttons != undefined ? opt.buttons : [];
	var init = opt.init != undefined ? opt.init : null;
	var callback = opt.callback != undefined ? opt.callback : null;
	// Modal bg
	jQuery('#Jacquespa_modal_bg').remove();
	jQuery('body').append('<div id="Jacquespa_modal_bg"></div>');
	jQuery('#Jacquespa_modal_bg').fadeIn();
	// Popup window
	jQuery('.Jacquespa_message').remove();
	var html = '<div class="Jacquespa_message Jacquespa_message_' + type + (buttons.length > 0 ? ' Jacquespa_message_dialog' : '') + '">'
		+ '<span class="Jacquespa_message_close iconadmin-cancel icon-cancel"></span>'
		+ (icon ? '<span class="Jacquespa_message_icon iconadmin-'+icon+' icon-'+icon+'"></span>' : '')
		+ (hdr ? '<h2 class="Jacquespa_message_header">'+hdr+'</h2>' : '');
	html += '<div class="Jacquespa_message_body">' + msg + '</div>';
	if (buttons.length > 0) {
		html += '<div class="Jacquespa_message_buttons">';
		for (var i=0; i<buttons.length; i++) {
			html += '<span class="Jacquespa_message_button">'+buttons[i]+'</span>';
		}
		html += '</div>';
	}
	html += '</div>';
	// Add popup to body
	jQuery('body').append(html);
	var popup = jQuery('body .Jacquespa_message').eq(0);
	// Prepare callback on buttons click
	if (callback != null) {
		Jacquespa_STORAGE['message_callback'] = callback;
		jQuery('.Jacquespa_message_button').on('click', function(e) {
			"use strict";
			var btn = jQuery(this).index();
			callback(btn+1, popup);
			Jacquespa_STORAGE['message_callback'] = null;
			Jacquespa_message_destroy();
		});
	}
	// Call init function
	if (init != null) init(popup);
	// Show (animate) popup
	var top = jQuery(window).scrollTop();
	jQuery('body .Jacquespa_message').animate({top: top+Math.round((jQuery(window).height()-jQuery('.Jacquespa_message').height())/2), opacity: 1}, {complete: function () {
		// Call init function
		//if (init != null) init(popup);
	}});
	// Delayed destroy (if need)
	if (delay > 0) {
		setTimeout(function() { Jacquespa_message_destroy(); }, delay);
	}
	return popup;
}

// Destroy message window
function Jacquespa_message_destroy() {
	"use strict";
	var top = jQuery(window).scrollTop();
	jQuery('#Jacquespa_modal_bg').fadeOut();
	jQuery('.Jacquespa_message').animate({top: top-jQuery('.Jacquespa_message').height(), opacity: 0});
	setTimeout(function() { jQuery('#Jacquespa_modal_bg').remove(); jQuery('.Jacquespa_message').remove(); }, 500);
}
