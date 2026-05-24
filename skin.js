// Garden Gnome Software - Skin
// Pano2VR 7.0.10/20025
// Filename: academialifepower.ggsk
// Generated 2024-04-01T18:12:59

function pano2vrSkin(player,base) {
	player.addVariable('vis_loader', 2, true, { ignoreInState: 0  });
	player.addVariable('vis_inicial', 2, false, { ignoreInState: 0  });
	player.addVariable('vis_localizacao', 2, false, { ignoreInState: 0  });
	player.addVariable('opt_url_popup', 2, true, { ignoreInState: 1  });
	player.addVariable('resp_phone', 2, false, { ignoreInState: 1  });
	player.addVariable('opt_hotspot_preview', 2, true, { ignoreInState: 1  });
	player.addVariable('var_hotspot', 1, 0, { ignoreInState: 0  });
	player.addVariable('vis_menumobile', 2, false, { ignoreInState: 0  });
	var me=this;
	var skin=this;
	var flag=false;
	var hotspotTemplates={};
	var skinKeyPressed = 0;
	this.player=player;
	player.setApiVersion(7);
	this.player.skinObj=this;
	this.divSkin=player.divSkin;
	this.ggUserdata=player.userdata;
	this.lastSize={ w: -1,h: -1 };
	var basePath="";
	var cssPrefix="";
	// auto detect base path
	if (base=='?') {
		var scripts = document.getElementsByTagName('script');
		for(var i=0;i<scripts.length;i++) {
			var src=scripts[i].src;
			if (src.indexOf('skin.js')>=0) {
				var p=src.lastIndexOf('/');
				if (p>=0) {
					basePath=src.substr(0,p+1);
				}
			}
		}
	} else
	if (base) {
		basePath=base;
	}
	this.elementMouseDown={};
	this.elementMouseOver={};
	var i;
	var hs,el,els,elo,ela,elHorScrollFg,elHorScrollBg,elVertScrollFg,elVertScrollBg,elCornerBg;
	var prefixes='Webkit,Moz,O,ms,Ms'.split(',');
	for(var i=0;i<prefixes.length;i++) {
		if (typeof document.body.style[prefixes[i] + 'Transform'] !== 'undefined') {
			cssPrefix='-' + prefixes[i].toLowerCase() + '-';
		}
	}
	
	player.setMargins(0,0,0,0);
	
	this.updateSize=function(startElement) {
		var stack=[];
		stack.push(startElement);
		while(stack.length>0) {
			var e=stack.pop();
			if (e.ggUpdatePosition) {
				e.ggUpdatePosition();
			}
			if (e.hasChildNodes()) {
				for(var i=0;i<e.childNodes.length;i++) {
					stack.push(e.childNodes[i]);
				}
			}
		}
	}
	
	player.addListener('changenode', function() { me.ggUserdata=player.userdata; });
	
	var parameterToTransform=function(p) {
		return p.def + 'translate(' + p.rx + 'px,' + p.ry + 'px) rotate(' + p.a + 'deg) scale(' + p.sx + ',' + p.sy + ')';
	}
	
	this.findElements=function(id,regex) {
		var r=[];
		var stack=[];
		var pat=new RegExp(id,'');
		stack.push(me.divSkin);
		while(stack.length>0) {
			var e=stack.pop();
			if (regex) {
				if (pat.test(e.ggId)) r.push(e);
			} else {
				if (e.ggId==id) r.push(e);
			}
			if (e.hasChildNodes()) {
				for(var i=0;i<e.childNodes.length;i++) {
					stack.push(e.childNodes[i]);
				}
			}
		}
		return r;
	}
	
	this._=function(text, params) {
		return player._(text, params);
	}
	
	this.languageChanged=function() {
		var stack=[];
		stack.push(me.divSkin);
		while(stack.length>0) {
			var e=stack.pop();
			if (e.ggUpdateText) {
				e.ggUpdateText();
			}
			if (e.ggUpdateAria) {
				e.ggUpdateAria();
			}
			if (e.hasChildNodes()) {
				for(var i=0;i<e.childNodes.length;i++) {
					stack.push(e.childNodes[i]);
				}
			}
		}
	}
	player.addListener('sizechanged', function () { me.updateSize(me.divSkin);});
	player.addListener('languagechanged', this.languageChanged);
	
	this.addSkin=function() {
		var hs='';
		this.ggCurrentTime=new Date().getTime();
		me._variable_resp_phone = {};
		me._variable_resp_phone.ggCurrentLogicState = -1;
		me._variable_resp_phone.logicBlock = function() {
			var newLogicState_resp_phone;
			if (
				((player.getViewerSize().width <= 1024))
			)
			{
				newLogicState_resp_phone = 0;
			}
			else {
				newLogicState_resp_phone = -1;
			}
			if (me._variable_resp_phone.ggCurrentLogicState != newLogicState_resp_phone) {
				me._variable_resp_phone.ggCurrentLogicState = newLogicState_resp_phone;
				if (me._variable_resp_phone.ggCurrentLogicState == 0) {
					player.setVariableValue('resp_phone', true);
				}
				else {
					player.setVariableValue('resp_phone', false);
				}
			}
		}
		el=me._timeranimation=document.createElement('div');
		el.ggTimestamp=skin.ggCurrentTime;
		el.ggLastIsActive=false;
		el.ggTimeout=3600000;
		el.ggId="timer-animation";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=false;
		el.className="ggskin ggskin_timer ";
		el.ggType='timer';
		hs ='';
		hs+='height : 20px;';
		hs+='left : 301px;';
		hs+='opacity : 0;';
		hs+='position : absolute;';
		hs+='top : 81px;';
		hs+='visibility : hidden;';
		hs+='width : 100px;';
		hs+='pointer-events:none;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._timeranimation.ggIsActive=function() {
			return (me._timeranimation.ggTimestamp + me._timeranimation.ggTimeout) >= skin.ggCurrentTime;
		}
		el.ggElementNodeId=function() {
			return player.getCurrentNode();
		}
		me._timeranimation.logicBlock_visible = function() {
			var newLogicStateVisible;
			if (
				((me._timeranimation.ggIsActive() == false))
			)
			{
				newLogicStateVisible = 0;
			}
			else {
				newLogicStateVisible = -1;
			}
			if (me._timeranimation.ggCurrentLogicStateVisible != newLogicStateVisible) {
				me._timeranimation.ggCurrentLogicStateVisible = newLogicStateVisible;
				me._timeranimation.style.transition='opacity 1000ms ease 0ms';
				if (me._timeranimation.ggCurrentLogicStateVisible == 0) {
					me._timeranimation.style.visibility="hidden";
					me._timeranimation.ggVisible=false;
				}
				else {
					me._timeranimation.style.visibility="hidden";
					me._timeranimation.ggVisible=false;
				}
			}
		}
		me._timeranimation.logicBlock_visible();
		me._timeranimation.logicBlock_alpha = function() {
			var newLogicStateAlpha;
			if (
				((player.getProjection() == 4))
			)
			{
				newLogicStateAlpha = 0;
			}
			else {
				newLogicStateAlpha = -1;
			}
			if (me._timeranimation.ggCurrentLogicStateAlpha != newLogicStateAlpha) {
				me._timeranimation.ggCurrentLogicStateAlpha = newLogicStateAlpha;
				me._timeranimation.style.transition='opacity 1000ms ease 0ms';
				if (me._timeranimation.ggCurrentLogicStateAlpha == 0) {
					setTimeout(function() { if (me._timeranimation.style.opacity == 0.0) { me._timeranimation.style.visibility="hidden"; } }, 1005);
					me._timeranimation.style.opacity=0;
				}
				else {
					setTimeout(function() { if (me._timeranimation.style.opacity == 0.0) { me._timeranimation.style.visibility="hidden"; } }, 1005);
					me._timeranimation.style.opacity=0;
				}
			}
		}
		me._timeranimation.logicBlock_alpha();
		me._timeranimation.ggDeactivate=function () {
			if (player.transitionsDisabled) {
				me._blackscreentint.style.transition='none';
			} else {
				me._blackscreentint.style.transition='all 1000ms ease 0ms';
			}
			me._blackscreentint.style.opacity='0';
			me._blackscreentint.style.visibility='hidden';
			if (
				(
					((player.nodeVisited(me._timeranimation.ggElementNodeId()) == false))
				)
			) {
				me._loading.style.transition='none';
				me._loading.style.visibility='hidden';
				me._loading.ggVisible=false;
			}
			if (
				(
					((player.nodeVisited(me._timeranimation.ggElementNodeId()) == false))
				)
			) {
				if (player.transitionsDisabled) {
					me._ativar_musica.style.transition='none';
				} else {
					me._ativar_musica.style.transition='all 1000ms ease 1000ms';
				}
				me._ativar_musica.style.opacity='1';
				me._ativar_musica.style.visibility=me._ativar_musica.ggVisible?'inherit':'hidden';
			}
		}
		me._timeranimation.ggCurrentLogicStateVisible = -1;
		me._timeranimation.ggCurrentLogicStateAlpha = -1;
		me._timeranimation.ggUpdateConditionTimer=function () {
			me._timeranimation.logicBlock_visible();
		}
		me._timeranimation.ggUpdatePosition=function (useTransition) {
		}
		me.divSkin.appendChild(me._timeranimation);
		el=me._blackscreentint=document.createElement('div');
		el.ggId="black-screen-tint";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='cursor : default;';
		hs+='height : 100%;';
		hs+='left : 1px;';
		hs+='position : absolute;';
		hs+='top : 0px;';
		hs+='visibility : inherit;';
		hs+='width : 100%;';
		hs+='pointer-events:auto;';
		hs+='background: rgba( 0, 0, 0, 0.6 ); backdrop-filter: blur( 16px );';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._blackscreentint.ggIsActive=function() {
			return false;
		}
		el.ggElementNodeId=function() {
			return player.getCurrentNode();
		}
		me._blackscreentint.ggUpdatePosition=function (useTransition) {
		}
		el=me._img_mobile_2=document.createElement('div');
		els=me._img_mobile_2__img=document.createElement('img');
		els.className='ggskin ggskin_img_mobile_2';
		hs=basePath + 'images/img_mobile_2.png';
		els.setAttribute('src',hs);
		els.ggNormalSrc=hs;
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els.className='ggskin ggskin_image';
		els['ondragstart']=function() { return false; };
		player.checkLoaded.push(els);
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="IMG_MOBILE_2";
		el.ggDx=0;
		el.ggDy=-100;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_image ";
		el.ggType='image';
		hs ='';
		hs+='height : 84px;';
		hs+='left : calc(50% - ((120px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((84px + 0px) / 2) - 100px);';
		hs+='visibility : inherit;';
		hs+='width : 120px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 100%';
		me._img_mobile_2.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._img_mobile_2.logicBlock_scaling = function() {
			var newLogicStateScaling;
			if (
				((player.getViewerSize().width > 600))
			)
			{
				newLogicStateScaling = 0;
			}
			else {
				newLogicStateScaling = -1;
			}
			if (me._img_mobile_2.ggCurrentLogicStateScaling != newLogicStateScaling) {
				me._img_mobile_2.ggCurrentLogicStateScaling = newLogicStateScaling;
				me._img_mobile_2.style.transition='transform 0s';
				if (me._img_mobile_2.ggCurrentLogicStateScaling == 0) {
					me._img_mobile_2.ggParameter.sx = 1.3;
					me._img_mobile_2.ggParameter.sy = 1.3;
					me._img_mobile_2.style.transform=parameterToTransform(me._img_mobile_2.ggParameter);
					skin.updateSize(me._img_mobile_2);
				}
				else {
					me._img_mobile_2.ggParameter.sx = 1;
					me._img_mobile_2.ggParameter.sy = 1;
					me._img_mobile_2.style.transform=parameterToTransform(me._img_mobile_2.ggParameter);
					skin.updateSize(me._img_mobile_2);
				}
			}
		}
		me._img_mobile_2.logicBlock_scaling();
		me._img_mobile_2.ggUpdatePosition=function (useTransition) {
		}
		me._blackscreentint.appendChild(me._img_mobile_2);
		me.divSkin.appendChild(me._blackscreentint);
		el=me._loading=document.createElement('div');
		el.ggId="loading";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_container ";
		el.ggType='container';
		hs ='';
		hs+='height : 60px;';
		hs+='left : calc(50% - ((210px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((60px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 210px;';
		hs+='pointer-events:none;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._loading.ggIsActive=function() {
			return false;
		}
		el.ggElementNodeId=function() {
			return player.getCurrentNode();
		}
		me._loading.ggUpdatePosition=function (useTransition) {
		}
		el=me._loadingtext=document.createElement('div');
		els=me._loadingtext__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="loadingtext";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'translate(-50%, -50%) ' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text titulo_1";
		el.ggType='text';
		hs ='';
		hs+='color : rgba(255,255,255,1);';
		hs+='height : auto;';
		hs+='left : calc(50% - ((0px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((0px + 0px) / 2) + 0px);';
		hs+='transform : translate(-50%, -50%);;';
		hs+='visibility : inherit;';
		hs+='width : auto;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='0% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='cursor: default;';
		hs+='width: auto;';
		hs+='height: auto;';
		hs+='border : 0px solid #000000;';
		hs+='cursor : default;';
		hs+='font-size: 18px;';
		hs+='font-weight: 500;';
		hs+='text-align: center;';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		els.setAttribute('style',hs);
		me._loadingtext.ggUpdateText=function() {
			var params = [];
			var hs = player._("O Tour Virtual esta carregando.\nPor favor, Aguarde...", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._loadingtext.ggUpdateText();
		el.appendChild(els);
		me._loadingtext.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._loadingtext.ggUpdatePosition=function (useTransition) {
		}
		me._loading.appendChild(me._loadingtext);
		me.divSkin.appendChild(me._loading);
		el=me._ativar_musica=document.createElement('div');
		el.ggId="ativar_musica";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : rgba(255,255,255,0.588235);';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 5px;';
		hs+='cursor : default;';
		hs+='height : 100px;';
		hs+='left : calc(50% - ((250px + 0px) / 2) + 0px);';
		hs+='opacity : 0;';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((100px + 0px) / 2) + 0px);';
		hs+='visibility : hidden;';
		hs+='width : 250px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._ativar_musica.ggIsActive=function() {
			return false;
		}
		el.ggElementNodeId=function() {
			return player.getCurrentNode();
		}
		me._ativar_musica.logicBlock_alpha = function() {
			var newLogicStateAlpha;
			if (
				((player.getVariableValue('vis_inicial') == true))
			)
			{
				newLogicStateAlpha = 0;
			}
			else {
				newLogicStateAlpha = -1;
			}
			if (me._ativar_musica.ggCurrentLogicStateAlpha != newLogicStateAlpha) {
				me._ativar_musica.ggCurrentLogicStateAlpha = newLogicStateAlpha;
				me._ativar_musica.style.transition='opacity 1000ms ease 3000ms';
				if (me._ativar_musica.ggCurrentLogicStateAlpha == 0) {
					me._ativar_musica.style.visibility=me._ativar_musica.ggVisible?'inherit':'hidden';
					me._ativar_musica.style.opacity=1;
				}
				else {
					setTimeout(function() { if (me._ativar_musica.style.opacity == 0.0) { me._ativar_musica.style.visibility="hidden"; } }, 4005);
					me._ativar_musica.style.opacity=0;
				}
			}
		}
		me._ativar_musica.logicBlock_alpha();
		me._ativar_musica.ggUpdatePosition=function (useTransition) {
		}
		el=me._texto_ativar=document.createElement('div');
		els=me._texto_ativar__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="TEXTO ATIVAR";
		el.ggDx=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='color : rgba(255,255,255,1);';
		hs+='cursor : default;';
		hs+='height : 30px;';
		hs+='left : calc(50% - ((150px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : 15px;';
		hs+='visibility : inherit;';
		hs+='width : 150px;';
		hs+='pointer-events:auto;';
		hs+='font-family: roboto; text-shadow: 0px 2px 3px #000000;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='cursor: default;';
		hs+='width: 100%;';
		hs+='height: auto;';
		hs+='max-height: 100%;';
		hs+='font-size: 20px;';
		hs+='font-weight: 600;';
		hs+='text-align: center;';
		hs+='position: absolute;';
		hs+='top: 50%;';
		hs+='transform: translate(0, -50%);';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		els.setAttribute('style',hs);
		me._texto_ativar.ggUpdateText=function() {
			var params = [];
			var hs = player._("ATIVAR SOM?", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._texto_ativar.ggUpdateText();
		el.appendChild(els);
		me._texto_ativar.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._texto_ativar.ggUpdatePosition=function (useTransition) {
		}
		me._ativar_musica.appendChild(me._texto_ativar);
		el=me._bt_sim=document.createElement('div');
		els=me._bt_sim__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="bt_sim";
		el.ggDx=-55;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='background : rgba(136,136,136,0.784314);';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 3px;';
		hs+='color : rgba(255,255,255,1);';
		hs+='cursor : pointer;';
		hs+='height : 25px;';
		hs+='left : calc(50% - ((95px + 0px) / 2) - 55px);';
		hs+='position : absolute;';
		hs+='top : 60px;';
		hs+='visibility : inherit;';
		hs+='width : 95px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: 100%;';
		hs+='font-size: 14px;';
		hs+='font-weight: 700;';
		hs+='text-align: center;';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		hs+="display: flex; text-align: center; justify-content: center; align-items: center;";
		els.setAttribute('style',hs);
		me._bt_sim.ggUpdateText=function() {
			var params = [];
			var hs = player._("SIM", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._bt_sim.ggUpdateText();
		el.appendChild(els);
		me._bt_sim.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._bt_sim.onclick=function (e) {
			player.moveToDefaultViewEx(2,1);
			if (player.transitionsDisabled) {
				me._bt_sim.style.transition='none';
			} else {
				me._bt_sim.style.transition='all 1000ms ease 0ms';
			}
			me._bt_sim.style.opacity='0';
			me._bt_sim.style.visibility='hidden';
			player.setVariableValue('vis_inicial', true);
				player.playSound("locucao","1");
				player.playSound("backgroundmusic","1");
			me._ativar_musica.style.transition='none';
			me._ativar_musica.style.visibility='hidden';
			me._ativar_musica.ggVisible=false;
		}
		me._bt_sim.ggUpdatePosition=function (useTransition) {
		}
		me._ativar_musica.appendChild(me._bt_sim);
		el=me._bt_no=document.createElement('div');
		els=me._bt_no__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="bt_n\xe3o";
		el.ggDx=55;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='background : rgba(136,136,136,0.784314);';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 3px;';
		hs+='color : rgba(255,255,255,1);';
		hs+='cursor : pointer;';
		hs+='height : 25px;';
		hs+='left : calc(50% - ((95px + 0px) / 2) + 55px);';
		hs+='position : absolute;';
		hs+='top : 60px;';
		hs+='visibility : inherit;';
		hs+='width : 95px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: 100%;';
		hs+='font-size: 14px;';
		hs+='font-weight: 700;';
		hs+='text-align: center;';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		hs+="display: flex; text-align: center; justify-content: center; align-items: center;";
		els.setAttribute('style',hs);
		me._bt_no.ggUpdateText=function() {
			var params = [];
			var hs = player._("N\xc3O", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._bt_no.ggUpdateText();
		el.appendChild(els);
		me._bt_no.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._bt_no.onclick=function (e) {
			player.moveToDefaultViewEx(2,1);
			if (player.transitionsDisabled) {
				me._bt_no.style.transition='none';
			} else {
				me._bt_no.style.transition='all 1000ms ease 0ms';
			}
			me._bt_no.style.opacity='0';
			me._bt_no.style.visibility='hidden';
			player.setVariableValue('vis_inicial', true);
				player.playSound("locucao","1");
				player.playSound("backgroundmusic","1");
			player.setVolume("backgroundmusic",0);
			player.setVolume("locucao",0);
			me._mute.style.transition='none';
			me._mute.style.visibility='hidden';
			me._mute.ggVisible=false;
			me._unmute.style.transition='none';
			me._unmute.style.visibility=(Number(me._unmute.style.opacity)>0||!me._unmute.style.opacity)?'inherit':'hidden';
			me._unmute.ggVisible=true;
			me._ativar_musica.style.transition='none';
			me._ativar_musica.style.visibility='hidden';
			me._ativar_musica.ggVisible=false;
		}
		me._bt_no.ggUpdatePosition=function (useTransition) {
		}
		me._ativar_musica.appendChild(me._bt_no);
		me.divSkin.appendChild(me._ativar_musica);
		el=me._css=document.createElement('div');
		el.ggId="CSS";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_code ";
		el.ggType='code';
		hs ='';
		hs+='height : 20px;';
		hs+='left : 0px;';
		hs+='position : absolute;';
		hs+='top : 0px;';
		hs+='visibility : inherit;';
		hs+='width : 100px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._css.ggIsActive=function() {
			return false;
		}
		el.ggElementNodeId=function() {
			return player.getCurrentNode();
		}
		me._css.ggUpdatePosition=function (useTransition) {
		}
		me.divSkin.appendChild(me._css);
		el=me._barra_superiorhibrido=document.createElement('div');
		el.ggId="BARRA_SUPERIOR-HIBRIDO";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #f26513;';
		hs+='border : 0px solid #000000;';
		hs+='cursor : default;';
		hs+='height : 35px;';
		hs+='left : 0px;';
		hs+='opacity : 0;';
		hs+='position : absolute;';
		hs+='top : 0px;';
		hs+='visibility : hidden;';
		hs+='width : 100%;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._barra_superiorhibrido.ggIsActive=function() {
			return false;
		}
		el.ggElementNodeId=function() {
			return player.getCurrentNode();
		}
		me._barra_superiorhibrido.logicBlock_alpha = function() {
			var newLogicStateAlpha;
			if (
				((player.getVariableValue('vis_inicial') == true))
			)
			{
				newLogicStateAlpha = 0;
			}
			else {
				newLogicStateAlpha = -1;
			}
			if (me._barra_superiorhibrido.ggCurrentLogicStateAlpha != newLogicStateAlpha) {
				me._barra_superiorhibrido.ggCurrentLogicStateAlpha = newLogicStateAlpha;
				me._barra_superiorhibrido.style.transition='opacity 1000ms ease 4000ms';
				if (me._barra_superiorhibrido.ggCurrentLogicStateAlpha == 0) {
					me._barra_superiorhibrido.style.visibility=me._barra_superiorhibrido.ggVisible?'inherit':'hidden';
					me._barra_superiorhibrido.style.opacity=1;
				}
				else {
					setTimeout(function() { if (me._barra_superiorhibrido.style.opacity == 0.0) { me._barra_superiorhibrido.style.visibility="hidden"; } }, 5005);
					me._barra_superiorhibrido.style.opacity=0;
				}
			}
		}
		me._barra_superiorhibrido.logicBlock_alpha();
		me._barra_superiorhibrido.ggUpdatePosition=function (useTransition) {
		}
		el=me._button_fullscreen=document.createElement('div');
		el.ggId="button_fullscreen";
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_container ";
		el.ggType='container';
		hs ='';
		hs+='height : 32px;';
		hs+='position : absolute;';
		hs+='right : 43px;';
		hs+='top : calc(50% - ((32px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 32px;';
		hs+='pointer-events:none;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._button_fullscreen.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._button_fullscreen.onclick=function (e) {
			player.toggleFullscreen();
		}
		me._button_fullscreen.ggUpdatePosition=function (useTransition) {
		}
		el=me._button_image_normalscreen=document.createElement('div');
		els=me._button_image_normalscreen__img=document.createElement('img');
		els.className='ggskin ggskin_button_image_normalscreen';
		hs='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADwAAAA8CAYAAAA6/NlyAAABAklEQVRoge3a0W3CMBjE8XPVAboBGYER0kmaFdiADboCTAIjMIJH6AbXF1QVIiHZn5VS5/97S5TYd2+2EwkAAABPyPbW9sn2aaH5put8n7VjvAYzvEkag2OUGKLzvTSJ8Y9QuHcU7h2Fe0fh3q2u8M3S0vaosqXbpmWYAoPtfcHzOaV0mN21vXelVk0eCeT72dzcbx6ypPMS4Stl1eW7tI0BAACAufT7wvYk6aNqoJTeWwR6JJDvklLaSfO19KBlD9ZLDQrmuy98Lnx/I2mKBKiUJR0Ln4+zPf7R9rD6W9bqTjwo3DsK947CvaNw71ZXOPoXz5eWPbjP1/k4WAcAAHg636MvwTwyzP7NAAAAAElFTkSuQmCC';
		els.setAttribute('src',hs);
		els.ggNormalSrc=hs;
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els.className='ggskin ggskin_button';
		els['ondragstart']=function() { return false; };
		player.checkLoaded.push(els);
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="button_image_normalscreen";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=false;
		el.className="ggskin ggskin_button ";
		el.ggType='button';
		hs ='';
		hs+='cursor : pointer;';
		hs+='height : 24px;';
		hs+='left : calc(50% - ((24px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((24px + 0px) / 2) + 0px);';
		hs+='visibility : hidden;';
		hs+='width : 24px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._button_image_normalscreen.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._button_image_normalscreen.logicBlock_size = function() {
			var newLogicStateSize;
			if (
				((player.getViewerSize().width < 600))
			)
			{
				newLogicStateSize = 0;
			}
			else {
				newLogicStateSize = -1;
			}
			if (me._button_image_normalscreen.ggCurrentLogicStateSize != newLogicStateSize) {
				me._button_image_normalscreen.ggCurrentLogicStateSize = newLogicStateSize;
				me._button_image_normalscreen.style.transition='width 0s, height 0s';
				if (me._button_image_normalscreen.ggCurrentLogicStateSize == 0) {
					me._button_image_normalscreen.style.width='20px';
					me._button_image_normalscreen.style.height='20px';
					me._button_image_normalscreen.style.left = 'calc(50% - (20px / 2))';
					me._button_image_normalscreen.style.top = 'calc(50% - (20px / 2))';
					skin.updateSize(me._button_image_normalscreen);
				}
				else {
					me._button_image_normalscreen.style.width='24px';
					me._button_image_normalscreen.style.height='24px';
					me._button_image_normalscreen.style.left = 'calc(50% - (24px / 2))';
					me._button_image_normalscreen.style.top = 'calc(50% - (24px / 2))';
					skin.updateSize(me._button_image_normalscreen);
				}
			}
		}
		me._button_image_normalscreen.logicBlock_size();
		me._button_image_normalscreen.logicBlock_visible = function() {
			var newLogicStateVisible;
			if (
				((player.getIsFullscreen() == true))
			)
			{
				newLogicStateVisible = 0;
			}
			else {
				newLogicStateVisible = -1;
			}
			if (me._button_image_normalscreen.ggCurrentLogicStateVisible != newLogicStateVisible) {
				me._button_image_normalscreen.ggCurrentLogicStateVisible = newLogicStateVisible;
				me._button_image_normalscreen.style.transition='width 0s, height 0s';
				if (me._button_image_normalscreen.ggCurrentLogicStateVisible == 0) {
					me._button_image_normalscreen.style.visibility=(Number(me._button_image_normalscreen.style.opacity)>0||!me._button_image_normalscreen.style.opacity)?'inherit':'hidden';
					me._button_image_normalscreen.ggVisible=true;
				}
				else {
					me._button_image_normalscreen.style.visibility="hidden";
					me._button_image_normalscreen.ggVisible=false;
				}
			}
		}
		me._button_image_normalscreen.logicBlock_visible();
		me._button_image_normalscreen.ggUpdatePosition=function (useTransition) {
		}
		me._button_fullscreen.appendChild(me._button_image_normalscreen);
		el=me._button_image_fullscreen=document.createElement('div');
		els=me._button_image_fullscreen__img=document.createElement('img');
		els.className='ggskin ggskin_button_image_fullscreen';
		hs='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADwAAAA8CAYAAAA6/NlyAAABPElEQVRoge3a7W3CMBgE4HsrBugIGaEbkE4CK7ABGzBDJwkjMII3OX6kqVIUIP7Il33PLxRZ1h2YYJkAIiIiIjOx7gXJI4BD0CRm36kCvROR82Zmp13vQgWgTpBpahUicu4GrjkAP6ETzuDqOX6PoTeI5JmtJkGo1Xjs9bF0oLmpcO5UOHdDP0svkfwC8DlBlmBmdh071rswgAvWt0Gx90NaxS1pFc5dv7BDu0+9LZJkOg69XqO/7J3fPWmdMlEsM9NN6xkVzp0K506Fc6fCuVPh3P0VJnkk2ZC8LBkotcdeW/yrxVeFXq9yl3Qpiisccmp5wsqOaX14FzazTR8BFbekVTh3Kpy7obt0RfLsM4mZeY2PQbKG3xZ4/2yi7uEPbwl6jBaRswH+f8IO/o'+
			'8ELcEhLOem9w8iIiKyQXeyzMqPNMs94AAAAABJRU5ErkJggg==';
		els.setAttribute('src',hs);
		els.ggNormalSrc=hs;
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els.className='ggskin ggskin_button';
		els['ondragstart']=function() { return false; };
		player.checkLoaded.push(els);
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="button_image_fullscreen";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_button ";
		el.ggType='button';
		hs ='';
		hs+='cursor : pointer;';
		hs+='height : 24px;';
		hs+='left : calc(50% - ((24px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((24px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 24px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._button_image_fullscreen.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._button_image_fullscreen.logicBlock_size = function() {
			var newLogicStateSize;
			if (
				((player.getViewerSize().width < 600))
			)
			{
				newLogicStateSize = 0;
			}
			else {
				newLogicStateSize = -1;
			}
			if (me._button_image_fullscreen.ggCurrentLogicStateSize != newLogicStateSize) {
				me._button_image_fullscreen.ggCurrentLogicStateSize = newLogicStateSize;
				me._button_image_fullscreen.style.transition='width 0s, height 0s';
				if (me._button_image_fullscreen.ggCurrentLogicStateSize == 0) {
					me._button_image_fullscreen.style.width='20px';
					me._button_image_fullscreen.style.height='20px';
					me._button_image_fullscreen.style.left = 'calc(50% - (20px / 2))';
					me._button_image_fullscreen.style.top = 'calc(50% - (20px / 2))';
					skin.updateSize(me._button_image_fullscreen);
				}
				else {
					me._button_image_fullscreen.style.width='24px';
					me._button_image_fullscreen.style.height='24px';
					me._button_image_fullscreen.style.left = 'calc(50% - (24px / 2))';
					me._button_image_fullscreen.style.top = 'calc(50% - (24px / 2))';
					skin.updateSize(me._button_image_fullscreen);
				}
			}
		}
		me._button_image_fullscreen.logicBlock_size();
		me._button_image_fullscreen.logicBlock_visible = function() {
			var newLogicStateVisible;
			if (
				((player.getIsFullscreen() == true))
			)
			{
				newLogicStateVisible = 0;
			}
			else {
				newLogicStateVisible = -1;
			}
			if (me._button_image_fullscreen.ggCurrentLogicStateVisible != newLogicStateVisible) {
				me._button_image_fullscreen.ggCurrentLogicStateVisible = newLogicStateVisible;
				me._button_image_fullscreen.style.transition='width 0s, height 0s';
				if (me._button_image_fullscreen.ggCurrentLogicStateVisible == 0) {
					me._button_image_fullscreen.style.visibility="hidden";
					me._button_image_fullscreen.ggVisible=false;
				}
				else {
					me._button_image_fullscreen.style.visibility=(Number(me._button_image_fullscreen.style.opacity)>0||!me._button_image_fullscreen.style.opacity)?'inherit':'hidden';
					me._button_image_fullscreen.ggVisible=true;
				}
			}
		}
		me._button_image_fullscreen.logicBlock_visible();
		me._button_image_fullscreen.ggUpdatePosition=function (useTransition) {
		}
		me._button_fullscreen.appendChild(me._button_image_fullscreen);
		me._barra_superiorhibrido.appendChild(me._button_fullscreen);
		el=me._button_mute=document.createElement('div');
		el.ggId="button_mute";
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_container ";
		el.ggType='container';
		hs ='';
		hs+='height : 32px;';
		hs+='position : absolute;';
		hs+='right : 10px;';
		hs+='top : calc(50% - ((32px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 32px;';
		hs+='pointer-events:none;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._button_mute.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._button_mute.ggUpdatePosition=function (useTransition) {
		}
		el=me._unmute=document.createElement('div');
		els=me._unmute__img=document.createElement('img');
		els.className='ggskin ggskin_unmute';
		hs='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADwAAAA8CAYAAAA6/NlyAAACxUlEQVRoge1a7XHbMAwFcxnAnSDaIO4GygT1BlEnSEZoJ8gIHsHJBPYGiSeIM4G9wesPQRHEShYoipZo6d35jrYBEo8AwU+iGTNmzLgwACQAlkPbcREAWAB4589iaHuCA8AaJdau+jchjAqML1HOAKwGs+RSALAVXj5efWhz0joK0i9D2xQcAP6gimRom4IDwKdPAgsGnkrWADY915uNzssAljxnFkh7rn88XmayMrmoCHNEtMqxrPTycBm7gayW8IZ1E2Vb0suZp+nuqBlbasKoZt+tsr0XofPeCwktWshqCK8s+UzRZmLpXCasrZ7uRJjrWQv5T2XbMjFmvlw0DUojfQkvUB3/rQSszg6XrVHOsVqkynrlWG71MoDURb4TUO5NXZAq67bHZeuG35'+
			'KvHcedt4dc4ZaIgpw8GGMORPQqfnpUqH2Icq1dt+e0kc+DWcPfj0SUKIzwwRsRFfvdVCF/oJLokoh2tkAjYeSJYugF+U6UNZG0p7KD9CHNnh2abBHWp+K7YhyfRPm+TqBpDCcuhgWGHJdtC4pW2RjOtKTXvBNkDIT3ouy9ZIyBcK+IgfCdKJ8apZSIgXAiyh9NQlrEQNglUUnZ2mgYNWFeD3wnKmPMrkVFJrV9nUAT4YODXSGRirImnOViQ+9hXuH81loVEL9EeaeQT0S5toPMOW1eyjVdVj1Rt3nxQRGaRTjLfe1PY8xZLwOA+PrDGOOd1SsGddgLu+yHgxwAdE5aHPYP1MNUYYP32k/ip78KNdfw7wbkpx7bPj2MKR3iIbJjWg3p9Iy+fVsRxUH8swdh2WHXf9WCPB8UxqvebmBEl2krdLhMQx7WmUM70rtxXpc6'+
			'1D/aC/FjIMLj8a4Ej80NenzygCk9asHUni1hSg/TakL5ep8e4v9l53gSVQiguhK7/ufDKO+jj5jQA/Fln3P5jBkzZowa/wDvzuH+Zvt2jAAAAABJRU5ErkJggg==';
		els.setAttribute('src',hs);
		els.ggNormalSrc=hs;
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els.className='ggskin ggskin_button';
		els['ondragstart']=function() { return false; };
		player.checkLoaded.push(els);
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="unmute";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=false;
		el.className="ggskin ggskin_button ";
		el.ggType='button';
		hs ='';
		hs+='cursor : pointer;';
		hs+='height : 24px;';
		hs+='left : calc(50% - ((24px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((24px + 0px) / 2) + 0px);';
		hs+='visibility : hidden;';
		hs+='width : 24px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._unmute.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._unmute.logicBlock_size = function() {
			var newLogicStateSize;
			if (
				((player.getViewerSize().width < 600))
			)
			{
				newLogicStateSize = 0;
			}
			else {
				newLogicStateSize = -1;
			}
			if (me._unmute.ggCurrentLogicStateSize != newLogicStateSize) {
				me._unmute.ggCurrentLogicStateSize = newLogicStateSize;
				me._unmute.style.transition='width 0s, height 0s';
				if (me._unmute.ggCurrentLogicStateSize == 0) {
					me._unmute.style.width='20px';
					me._unmute.style.height='20px';
					me._unmute.style.left = 'calc(50% - (20px / 2))';
					me._unmute.style.top = 'calc(50% - (20px / 2))';
					skin.updateSize(me._unmute);
				}
				else {
					me._unmute.style.width='24px';
					me._unmute.style.height='24px';
					me._unmute.style.left = 'calc(50% - (24px / 2))';
					me._unmute.style.top = 'calc(50% - (24px / 2))';
					skin.updateSize(me._unmute);
				}
			}
		}
		me._unmute.logicBlock_size();
		me._unmute.onclick=function (e) {
			player.setVolume("backgroundmusic",0.5);
			player.setVolume("locucao",1);
			me._unmute.style.transition='none';
			me._unmute.style.visibility='hidden';
			me._unmute.ggVisible=false;
			me._mute.style.transition='none';
			me._mute.style.visibility=(Number(me._mute.style.opacity)>0||!me._mute.style.opacity)?'inherit':'hidden';
			me._mute.ggVisible=true;
		}
		me._unmute.ggUpdatePosition=function (useTransition) {
		}
		me._button_mute.appendChild(me._unmute);
		el=me._mute=document.createElement('div');
		els=me._mute__img=document.createElement('img');
		els.className='ggskin ggskin_mute';
		hs='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADwAAAA8CAYAAAA6/NlyAAAB20lEQVRoge2a3XWDMAxGP/V0gIyQERiBbJANmkzQbtIR6AYZgW6QjNAN2g2+PgD94YCxjRz7JLqvxJJuZGxDAhiGYRiGYRiGUSwkNyQbkqfctSSHZEXyzF/qnPU8pgxOsgLQAtikzBPCQ6rAJcoCiYRJHgCcUZhsEkge6KbOWZ9qh0m+Amg0Y2qjtmiRbAActOKlYnWHhz0WCrL9Xn0mGXXvrx3vk2Az2mN9qB3FDgQX7Ts+usN9wBZAFRvDQQWg9ZUOmWHOe5jk1hHoCcDWJ4kPInIkiT/5BumdiHw5ahzLXgA4x8wFWtpeYqkX8jajz89Oz5DPLsluE8kuCvuKqMn2weqcwktCqrKlCDvEdGVLEp6RXiWb7GlJCxE5AnibuBS1GhcvrE3xwpw/VA'+
			'QdTgaKFp6QveD/9I6SnkqUfdGaWKySbkv3dfDoA97k0VIWklcA9jOXnxH3zmonIu8z+YIfBGLGRMFu2oc+C892OKZbMWOjV2kR+QCwQ/eNahPUJcfhRB92bz3atR3uYzUhndUeH5NslfA1UDt4XHValQTJl5I7nAS69/A6d31JILkn+Xk3wsDPb8Nj6TpnTUmflkTkgm6v1j31lA67vfrEe/jLg2EYhmEYhmHcKN93MK1gdQ8BEgAAAABJRU5ErkJggg==';
		els.setAttribute('src',hs);
		els.ggNormalSrc=hs;
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els.className='ggskin ggskin_button';
		els['ondragstart']=function() { return false; };
		player.checkLoaded.push(els);
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="mute";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_button ";
		el.ggType='button';
		hs ='';
		hs+='cursor : pointer;';
		hs+='height : 24px;';
		hs+='left : calc(50% - ((24px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((24px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 24px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._mute.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._mute.logicBlock_size = function() {
			var newLogicStateSize;
			if (
				((player.getViewerSize().width < 600))
			)
			{
				newLogicStateSize = 0;
			}
			else {
				newLogicStateSize = -1;
			}
			if (me._mute.ggCurrentLogicStateSize != newLogicStateSize) {
				me._mute.ggCurrentLogicStateSize = newLogicStateSize;
				me._mute.style.transition='width 0s, height 0s';
				if (me._mute.ggCurrentLogicStateSize == 0) {
					me._mute.style.width='20px';
					me._mute.style.height='20px';
					me._mute.style.left = 'calc(50% - (20px / 2))';
					me._mute.style.top = 'calc(50% - (20px / 2))';
					skin.updateSize(me._mute);
				}
				else {
					me._mute.style.width='24px';
					me._mute.style.height='24px';
					me._mute.style.left = 'calc(50% - (24px / 2))';
					me._mute.style.top = 'calc(50% - (24px / 2))';
					skin.updateSize(me._mute);
				}
			}
		}
		me._mute.logicBlock_size();
		me._mute.onclick=function (e) {
			player.setVolume("locucao",0);
			player.setVolume("backgroundmusic",0);
			me._mute.style.transition='none';
			me._mute.style.visibility='hidden';
			me._mute.ggVisible=false;
			me._unmute.style.transition='none';
			me._unmute.style.visibility=(Number(me._unmute.style.opacity)>0||!me._unmute.style.opacity)?'inherit':'hidden';
			me._unmute.ggVisible=true;
		}
		me._mute.ggUpdatePosition=function (useTransition) {
		}
		me._button_mute.appendChild(me._mute);
		me._barra_superiorhibrido.appendChild(me._button_mute);
		me.divSkin.appendChild(me._barra_superiorhibrido);
		el=me._menu_desk=document.createElement('div');
		el.ggId="MENU_DESK";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=false;
		el.className="ggskin ggskin_container ";
		el.ggType='container';
		hs ='';
		hs+='height : 125px;';
		hs+='left : 45px;';
		hs+='opacity : 0;';
		hs+='position : absolute;';
		hs+='top : 15px;';
		hs+='visibility : hidden;';
		hs+='width : 210px;';
		hs+='pointer-events:none;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._menu_desk.ggIsActive=function() {
			return false;
		}
		el.ggElementNodeId=function() {
			return player.getCurrentNode();
		}
		me._menu_desk.logicBlock_visible = function() {
			var newLogicStateVisible;
			if (
				((player.getViewerSize().width > 600))
			)
			{
				newLogicStateVisible = 0;
			}
			else {
				newLogicStateVisible = -1;
			}
			if (me._menu_desk.ggCurrentLogicStateVisible != newLogicStateVisible) {
				me._menu_desk.ggCurrentLogicStateVisible = newLogicStateVisible;
				me._menu_desk.style.transition='opacity 1000ms ease 4000ms';
				if (me._menu_desk.ggCurrentLogicStateVisible == 0) {
					me._menu_desk.style.visibility=(Number(me._menu_desk.style.opacity)>0||!me._menu_desk.style.opacity)?'inherit':'hidden';
					me._menu_desk.ggVisible=true;
				}
				else {
					me._menu_desk.style.visibility="hidden";
					me._menu_desk.ggVisible=false;
				}
			}
		}
		me._menu_desk.logicBlock_visible();
		me._menu_desk.logicBlock_alpha = function() {
			var newLogicStateAlpha;
			if (
				((player.getVariableValue('vis_inicial') == true))
			)
			{
				newLogicStateAlpha = 0;
			}
			else {
				newLogicStateAlpha = -1;
			}
			if (me._menu_desk.ggCurrentLogicStateAlpha != newLogicStateAlpha) {
				me._menu_desk.ggCurrentLogicStateAlpha = newLogicStateAlpha;
				me._menu_desk.style.transition='opacity 1000ms ease 4000ms';
				if (me._menu_desk.ggCurrentLogicStateAlpha == 0) {
					me._menu_desk.style.visibility=me._menu_desk.ggVisible?'inherit':'hidden';
					me._menu_desk.style.opacity=1;
				}
				else {
					setTimeout(function() { if (me._menu_desk.style.opacity == 0.0) { me._menu_desk.style.visibility="hidden"; } }, 5005);
					me._menu_desk.style.opacity=0;
				}
			}
		}
		me._menu_desk.logicBlock_alpha();
		me._menu_desk.ggUpdatePosition=function (useTransition) {
		}
		el=me._ct_endereco=document.createElement('div');
		el.ggId="CT_ENDERECO";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #f26513;';
		hs+='border : 0px solid #000000;';
		hs+='cursor : default;';
		hs+='height : 60px;';
		hs+='left : 0px;';
		hs+='position : absolute;';
		hs+='top : 125px;';
		hs+='visibility : inherit;';
		hs+='width : 210px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._ct_endereco.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._ct_endereco.ggUpdatePosition=function (useTransition) {
		}
		el=me._txt_endereo=document.createElement('div');
		els=me._txt_endereo__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="TXT_ENDERE\xc7O";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text titulo_1";
		el.ggType='text';
		hs ='';
		hs+='color : rgba(255,255,255,1);';
		hs+='height : auto;';
		hs+='left : -1px;';
		hs+='position : absolute;';
		hs+='top : 22px;';
		hs+='visibility : inherit;';
		hs+='width : auto;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='cursor: default;';
		hs+='width: auto;';
		hs+='height: auto;';
		hs+='border : 0px solid #000000;';
		hs+='cursor : default;';
		hs+='font-size: 14px;';
		hs+='font-weight: 500;';
		hs+='text-align: left;';
		hs+='white-space: pre;';
		hs+='padding: 0px 0px 0px 10px;';
		hs+='overflow: hidden;';
		els.setAttribute('style',hs);
		me._txt_endereo.ggUpdateText=function() {
			var params = [];
			var hs = player._("Rua Travessa Cana\xe3, 441\nNova Cana\xe3", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._txt_endereo.ggUpdateText();
		el.appendChild(els);
		me._txt_endereo.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._txt_endereo.ggUpdatePosition=function (useTransition) {
		}
		me._ct_endereco.appendChild(me._txt_endereo);
		el=me._unidade=document.createElement('div');
		els=me._unidade__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="UNIDADE";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text titulo_1";
		el.ggType='text';
		hs ='';
		hs+='color : rgba(255,255,255,1);';
		hs+='height : auto;';
		hs+='left : 0px;';
		hs+='position : absolute;';
		hs+='top : 5px;';
		hs+='visibility : inherit;';
		hs+='width : auto;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='cursor: default;';
		hs+='width: auto;';
		hs+='height: auto;';
		hs+='border : 0px solid #000000;';
		hs+='cursor : default;';
		hs+='font-size: 10px;';
		hs+='font-weight: 500;';
		hs+='text-align: left;';
		hs+='white-space: pre;';
		hs+='padding: 0px 0px 0px 10px;';
		hs+='overflow: hidden;';
		els.setAttribute('style',hs);
		me._unidade.ggUpdateText=function() {
			var params = [];
			var hs = player._("Unidade:", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._unidade.ggUpdateText();
		el.appendChild(els);
		me._unidade.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._unidade.ggUpdatePosition=function (useTransition) {
		}
		me._ct_endereco.appendChild(me._unidade);
		el=me._image_2=document.createElement('div');
		els=me._image_2__img=document.createElement('img');
		els.className='ggskin ggskin_image_2';
		hs='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAsTAAALEwEAmpwYAAAFJGlUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4gPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iQWRvYmUgWE1QIENvcmUgOS4xLWMwMDIgNzkuZjM1NGVmYywgMjAyMy8xMS8wOS0xMjo0MDoyNyAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YW'+
			'JvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczpkYz0iaHR0cDovL3B1cmwub3JnL2RjL2VsZW1lbnRzLzEuMS8iIHhtbG5zOnBob3Rvc2hvcD0iaHR0cDovL25zLmFkb2JlLmNvbS9waG90b3Nob3AvMS4wLyIgeG1sbnM6eG1wTU09Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9tbS8iIHhtbG5zOnN0RXZ0PSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvc1R5cGUvUmVzb3VyY2VFdmVudCMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIDI1LjUgKDIwMjQwMTExLm0uMjQ2MiBlODFkZjAzKSAgKFdpbmRvd3MpIiB4bXA6Q3Jl'+
			'YXRlRGF0ZT0iMjAyNC0wMS0xNFQxNjowMjozOC0wMzowMCIgeG1wOk1vZGlmeURhdGU9IjIwMjQtMDEtMTRUMTY6MDM6MjktMDM6MDAiIHhtcDpNZXRhZGF0YURhdGU9IjIwMjQtMDEtMTRUMTY6MDM6MjktMDM6MDAiIGRjOmZvcm1hdD0iaW1hZ2UvcG5nIiBwaG90b3Nob3A6Q29sb3JNb2RlPSIzIiB4bXBNTTpJbnN0YW5jZUlEPSJ4bXAuaWlkOjE4M2RkNWI1LTBlNzgtYjQ0Mi05MWFmLWQyZDFlODE2M2VhYiIgeG1wTU06RG9jdW1lbnRJRD0ieG1wLmRpZDoxODNkZDViNS0wZTc4LWI0NDItOTFhZi1kMmQxZTgxNjNlYWIiIHhtcE1NOk9yaWdpbmFsRG9jdW1lbnRJRD0ieG1wLmRpZDoxODNkZD'+
			'ViNS0wZTc4LWI0NDItOTFhZi1kMmQxZTgxNjNlYWIiPiA8eG1wTU06SGlzdG9yeT4gPHJkZjpTZXE+IDxyZGY6bGkgc3RFdnQ6YWN0aW9uPSJjcmVhdGVkIiBzdEV2dDppbnN0YW5jZUlEPSJ4bXAuaWlkOjE4M2RkNWI1LTBlNzgtYjQ0Mi05MWFmLWQyZDFlODE2M2VhYiIgc3RFdnQ6d2hlbj0iMjAyNC0wMS0xNFQxNjowMjozOC0wMzowMCIgc3RFdnQ6c29mdHdhcmVBZ2VudD0iQWRvYmUgUGhvdG9zaG9wIDI1LjUgKDIwMjQwMTExLm0uMjQ2MiBlODFkZjAzKSAgKFdpbmRvd3MpIi8+IDwvcmRmOlNlcT4gPC94bXBNTTpIaXN0b3J5PiA8L3JkZjpEZXNjcmlwdGlvbj4gPC9yZGY6UkRGPiA8L3g6'+
			'eG1wbWV0YT4gPD94cGFja2V0IGVuZD0iciI/PpHlE+0AAAPxSURBVHic7dtbiFZVFAfw32cTMhHjQ0g4UdigRD1YFlJBkb1EZT0MSDeIKMgieigiiKJ66kZvSRDUQ4gyQRFFYoHUgxhFZlMR4djNMMaSHmoI7OK0e9gWH5Uz376cc4TxDwMD31r/vdafffZZe+19eiEECxmLug6gaxwXoOsAusaCF2Co5fEW43ycg9OwFD38iGlMYTd+aSugNgTo4TrcgrUYnsd+FjuxBZtxqMnghBCa/Ls3hDAT8vFHCOGxEMLipmLsNVQHXIuXcFIlvoANeKES3z9oQoBncVdt0iN4DeM1CWsL8CaurEn4P/gEF+HXGmQ1BdiKdbXI5sGk+DYpRq06YKP2kofVeLUGUQ0B1uPuCjypGMc9pSSlj8AwvsRoaSCZOIwV+DaXoHQGPK'+
			'C75ImF3KMlBCUz4GTswyklAVTCSnEmJqOkFL5BfvJ7xVJ3Cn9iTCyXc1f2m+XOhIIycmtmeXv7HJzXhBBmMzgnc/PIfQSGsV/6DBgXq7m5sAYfZMQ0hm9SnXIXwVXSk3/E/MnDLtyaGpDMxydXgJWJ9t/j6QT7F/FR4hhnJdojX4AzEu23Sa/d30i0Pz3RHvkCLE20/yxjjFSfJRljZAuQ6pez0qb69DLGyBbgYKJ96ppBLHFTMJMxRrYA+xPtr8gY46pE+9SYkC/AF4n2K3BHgv3VuCxxjKlEe+TvBZbgO3E/kIILzP96G8Wn0uuMs7En0Sd7BvwsFiyp2CXuIY6GtfhcevJ7ZSRP2WZoOy5P9FmECTws9vz3iKv9mbgeF2bG8namX9F2eJXYoDwWsE4stpJR2hH6GOeWEFTAQbEy/S3HubQjNFHoXwOvyEye8hkw'+
			'KnaFTiwhKcQafJjrXDoDpsXFrCtsV5A8ddriGytw5OKZUoIaAkzi5Qo8qXhPPI0qQq2Toacq8bQ+Zi0BdmNTJa5B8A5er0FU83B0TOzNZ+3LE3GpeIukGDUvSX2NxyvyHQ2bVEqe+vcDhsSt8vKapH04JG6tp2sR1r4mdxj3V+bsx4MqJk8zV2SIr8X1lTnfx8WVORsTYLm4IJ5QkfMSvFuRD83dFN2H+yryPamB5GluBvyNLbipkGOH9P7gwGhagBGx67Ms039W7PWlNmEHRtOXpWdwW4H/nRpMnnZui7+FJzL8NmvgZui/0fQj0I8dYgk7CL4Sb5T/3lw4EW0KsExcD0YGsB3k/KAK2vxg4gBuHMBug5aSp/0vRrbhoTl+fw7PtxQL2n0E+jHhvydEOw2+RlRDVwIQp/nqI/8fEBe9n9oOoksBThUPWIdwno5Omd'+
			'r+aKofP4jX5kZ0eMTW5Qw4JrDgvxs8LkDXAXSNBS/AX+WOgGR/t7piAAAAAElFTkSuQmCC';
		els.setAttribute('src',hs);
		els.ggNormalSrc=hs;
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els.className='ggskin ggskin_image';
		els['ondragstart']=function() { return false; };
		player.checkLoaded.push(els);
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Image 2";
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_image ";
		el.ggType='image';
		hs ='';
		hs+='cursor : pointer;';
		hs+='height : 24px;';
		hs+='position : absolute;';
		hs+='right : 9px;';
		hs+='top : calc(50% - ((24px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 24px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._image_2.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._image_2.onclick=function (e) {
			player.setVariableValue('vis_localizacao', true);
		}
		me._image_2.ggUpdatePosition=function (useTransition) {
		}
		me._ct_endereco.appendChild(me._image_2);
		me._menu_desk.appendChild(me._ct_endereco);
		el=me._logo=document.createElement('div');
		el.ggId="LOGO";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_container ";
		el.ggType='container';
		hs ='';
		hs+='height : 125px;';
		hs+='left : 0px;';
		hs+='position : absolute;';
		hs+='top : 0px;';
		hs+='visibility : inherit;';
		hs+='width : 210px;';
		hs+='pointer-events:none;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._logo.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._logo.ggUpdatePosition=function (useTransition) {
		}
		el=me._ct_logo=document.createElement('div');
		el.ggId="CT_LOGO";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #000000;';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 10px 10px 0px 0px;';
		hs+='cursor : default;';
		hs+='height : 125px;';
		hs+='left : 0px;';
		hs+='position : absolute;';
		hs+='top : 0px;';
		hs+='visibility : inherit;';
		hs+='width : 210px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._ct_logo.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._ct_logo.ggUpdatePosition=function (useTransition) {
		}
		el=me._image_1=document.createElement('div');
		els=me._image_1__img=document.createElement('img');
		els.className='ggskin ggskin_image_1';
		hs=basePath + 'images/image_1.png';
		els.setAttribute('src',hs);
		els.ggNormalSrc=hs;
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els.className='ggskin ggskin_image';
		els['ondragstart']=function() { return false; };
		player.checkLoaded.push(els);
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Image 1";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_image ";
		el.ggType='image';
		hs ='';
		hs+='height : 95px;';
		hs+='left : calc(50% - ((135px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((95px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 135px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._image_1.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._image_1.ggUpdatePosition=function (useTransition) {
		}
		me._ct_logo.appendChild(me._image_1);
		me._logo.appendChild(me._ct_logo);
		me._menu_desk.appendChild(me._logo);
		me.divSkin.appendChild(me._menu_desk);
		el=me._menu_botoes_desk=document.createElement('div');
		el.ggId="MENU_BOTOES_DESK";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=false;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #0d0d0d;';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 0px 0px 10px 10px;';
		hs+='cursor : default;';
		hs+='height : 370px;';
		hs+='left : 45px;';
		hs+='opacity : 0;';
		hs+='position : absolute;';
		hs+='top : 200px;';
		hs+='visibility : hidden;';
		hs+='width : 210px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._menu_botoes_desk.ggIsActive=function() {
			return false;
		}
		el.ggElementNodeId=function() {
			return player.getCurrentNode();
		}
		me._menu_botoes_desk.logicBlock_visible = function() {
			var newLogicStateVisible;
			if (
				((player.getViewerSize().width > 600))
			)
			{
				newLogicStateVisible = 0;
			}
			else {
				newLogicStateVisible = -1;
			}
			if (me._menu_botoes_desk.ggCurrentLogicStateVisible != newLogicStateVisible) {
				me._menu_botoes_desk.ggCurrentLogicStateVisible = newLogicStateVisible;
				me._menu_botoes_desk.style.transition='opacity 1000ms ease 4000ms';
				if (me._menu_botoes_desk.ggCurrentLogicStateVisible == 0) {
					me._menu_botoes_desk.style.visibility=(Number(me._menu_botoes_desk.style.opacity)>0||!me._menu_botoes_desk.style.opacity)?'inherit':'hidden';
					me._menu_botoes_desk.ggVisible=true;
				}
				else {
					me._menu_botoes_desk.style.visibility="hidden";
					me._menu_botoes_desk.ggVisible=false;
				}
			}
		}
		me._menu_botoes_desk.logicBlock_visible();
		me._menu_botoes_desk.logicBlock_alpha = function() {
			var newLogicStateAlpha;
			if (
				((player.getVariableValue('vis_inicial') == true))
			)
			{
				newLogicStateAlpha = 0;
			}
			else {
				newLogicStateAlpha = -1;
			}
			if (me._menu_botoes_desk.ggCurrentLogicStateAlpha != newLogicStateAlpha) {
				me._menu_botoes_desk.ggCurrentLogicStateAlpha = newLogicStateAlpha;
				me._menu_botoes_desk.style.transition='opacity 1000ms ease 4000ms';
				if (me._menu_botoes_desk.ggCurrentLogicStateAlpha == 0) {
					me._menu_botoes_desk.style.visibility=me._menu_botoes_desk.ggVisible?'inherit':'hidden';
					me._menu_botoes_desk.style.opacity=1;
				}
				else {
					setTimeout(function() { if (me._menu_botoes_desk.style.opacity == 0.0) { me._menu_botoes_desk.style.visibility="hidden"; } }, 5005);
					me._menu_botoes_desk.style.opacity=0;
				}
			}
		}
		me._menu_botoes_desk.logicBlock_alpha();
		me._menu_botoes_desk.ggUpdatePosition=function (useTransition) {
		}
		el=me._scrollarea_1=document.createElement('div');
		els=me._scrollarea_1__content=document.createElement('div');
		els.className='ggskin ggskin_subelement ggskin_scrollarea';
		el.ggContent=els;
		el.appendChild(els);
		el.ggHorScrollVisible = false;
		el.ggVertScrollVisible = false;
		el.ggContentLeftOffset = 0;
		el.ggContentTopOffset = 0;
		el.ggContentWidth = 0;
		el.ggContentHeight = 0;
		el.ggDragInertiaX = 0;
		el.ggDragInertiaY = 0;
		el.ggVPercentVisible = 1.0;
		el.ggHPercentVisible = 1.0;
		el.ggIsDragging = false;
		hs ='';
		hs+='height : 35px;';
		hs+='left : 0px;';
		hs+='overflow-x : visible;';
		hs+='overflow-y : visible;';
		hs+='position : absolute;';
		hs+='top : 0px;';
		hs+='width : 209px;';
		hs+="";
		els.setAttribute('style',hs);
		me._scrollarea_1.ggScrollByX = function(diffX) {
			if(!me._scrollarea_1.ggHorScrollVisible || diffX == 0 || me._scrollarea_1.ggHPercentVisible >= 1.0) return;
			me._scrollarea_1.ggScrollPosX = (me._scrollarea_1__horScrollFg.offsetLeft + diffX);
			me._scrollarea_1.ggScrollPosX = Math.max(me._scrollarea_1.ggScrollPosX, 0);
			me._scrollarea_1.ggScrollPosX = Math.min(me._scrollarea_1.ggScrollPosX, me._scrollarea_1__horScrollBg.offsetWidth - me._scrollarea_1__horScrollFg.offsetWidth);
			me._scrollarea_1__horScrollFg.style.left = me._scrollarea_1.ggScrollPosX + 'px';
			let percentScrolled = me._scrollarea_1.ggScrollPosX / (me._scrollarea_1__horScrollBg.offsetWidth - me._scrollarea_1__horScrollFg.offsetWidth);
			me._scrollarea_1__content.style.left = -(Math.round((me._scrollarea_1.ggContentWidth * (1.0 - me._scrollarea_1.ggHPercentVisible)) * percentScrolled)) + me._scrollarea_1.ggContentLeftOffset + 'px';
			me._scrollarea_1.ggScrollPosXPercent = (me._scrollarea_1__horScrollFg.offsetLeft / me._scrollarea_1__horScrollBg.offsetWidth);
		}
		me._scrollarea_1.ggScrollByXSmooth = function(diffX) {
			if(!me._scrollarea_1.ggHorScrollVisible || diffX == 0 || me._scrollarea_1.ggHPercentVisible >= 1.0) return;
			var scrollPerInterval = diffX / 25;
			var scrollCurrX = 0;
			var id = setInterval(function() {
				scrollCurrX += scrollPerInterval;
				me._scrollarea_1.ggScrollPosX += scrollPerInterval;
				if (diffX > 0 && (scrollCurrX >= diffX || me._scrollarea_1.ggScrollPosX >= me._scrollarea_1__horScrollBg.offsetWidth - me._scrollarea_1__horScrollFg.offsetWidth)) {
					me._scrollarea_1.ggScrollPosX = Math.min(me._scrollarea_1.ggScrollPosX, me._scrollarea_1__horScrollBg.offsetWidth - me._scrollarea_1__horScrollFg.offsetWidth);
					clearInterval(id);
				}
				if (diffX < 0 && (scrollCurrX <= diffX || me._scrollarea_1.ggScrollPosX <= 0)) {
					me._scrollarea_1.ggScrollPosX = Math.max(me._scrollarea_1.ggScrollPosX, 0);
					clearInterval(id);
				}
			me._scrollarea_1__horScrollFg.style.left = me._scrollarea_1.ggScrollPosX + 'px';
			let percentScrolled = me._scrollarea_1.ggScrollPosX / (me._scrollarea_1__horScrollBg.offsetWidth - me._scrollarea_1__horScrollFg.offsetWidth);
			me._scrollarea_1__content.style.left = -(Math.round((me._scrollarea_1.ggContentWidth * (1.0 - me._scrollarea_1.ggHPercentVisible)) * percentScrolled)) + me._scrollarea_1.ggContentLeftOffset + 'px';
			me._scrollarea_1.ggScrollPosXPercent = (me._scrollarea_1__horScrollFg.offsetLeft / me._scrollarea_1__horScrollBg.offsetWidth);
			}, 10);
		}
		me._scrollarea_1.ggScrollByY = function(diffY) {
			if(!me._scrollarea_1.ggVertScrollVisible || diffY == 0 || me._scrollarea_1.ggVPercentVisible >= 1.0) return;
			me._scrollarea_1.ggScrollPosY = (me._scrollarea_1__vertScrollFg.offsetTop + diffY);
			me._scrollarea_1.ggScrollPosY = Math.max(me._scrollarea_1.ggScrollPosY, 0);
			me._scrollarea_1.ggScrollPosY = Math.min(me._scrollarea_1.ggScrollPosY, me._scrollarea_1__vertScrollBg.offsetHeight - me._scrollarea_1__vertScrollFg.offsetHeight);
			me._scrollarea_1__vertScrollFg.style.top = me._scrollarea_1.ggScrollPosY + 'px';
			let percentScrolled = me._scrollarea_1.ggScrollPosY / (me._scrollarea_1__vertScrollBg.offsetHeight - me._scrollarea_1__vertScrollFg.offsetHeight);
			me._scrollarea_1__content.style.top = -(Math.round((me._scrollarea_1.ggContentHeight * (1.0 - me._scrollarea_1.ggVPercentVisible)) * percentScrolled)) + me._scrollarea_1.ggContentTopOffset + 'px';
			me._scrollarea_1.ggScrollPosYPercent = (me._scrollarea_1__vertScrollFg.offsetTop / me._scrollarea_1__vertScrollBg.offsetHeight);
		}
		me._scrollarea_1.ggScrollByYSmooth = function(diffY) {
			if(!me._scrollarea_1.ggVertScrollVisible || diffY == 0 || me._scrollarea_1.ggVPercentVisible >= 1.0) return;
			var scrollPerInterval = diffY / 25;
			var scrollCurrY = 0;
			var id = setInterval(function() {
				scrollCurrY += scrollPerInterval;
				me._scrollarea_1.ggScrollPosY += scrollPerInterval;
				if (diffY > 0 && (scrollCurrY >= diffY || me._scrollarea_1.ggScrollPosY >= me._scrollarea_1__vertScrollBg.offsetHeight - me._scrollarea_1__vertScrollFg.offsetHeight)) {
					me._scrollarea_1.ggScrollPosY = Math.min(me._scrollarea_1.ggScrollPosY, me._scrollarea_1__vertScrollBg.offsetHeight - me._scrollarea_1__vertScrollFg.offsetHeight);
					clearInterval(id);
				}
				if (diffY < 0 && (scrollCurrY <= diffY || me._scrollarea_1.ggScrollPosY <= 0)) {
					me._scrollarea_1.ggScrollPosY = Math.max(me._scrollarea_1.ggScrollPosY, 0);
					clearInterval(id);
				}
			me._scrollarea_1__vertScrollFg.style.top = me._scrollarea_1.ggScrollPosY + 'px';
			let percentScrolled = me._scrollarea_1.ggScrollPosY / (me._scrollarea_1__vertScrollBg.offsetHeight - me._scrollarea_1__vertScrollFg.offsetHeight);
			me._scrollarea_1__content.style.top = -(Math.round((me._scrollarea_1.ggContentHeight * (1.0 - me._scrollarea_1.ggVPercentVisible)) * percentScrolled)) + me._scrollarea_1.ggContentTopOffset + 'px';
			me._scrollarea_1.ggScrollPosYPercent = (me._scrollarea_1__vertScrollFg.offsetTop / me._scrollarea_1__vertScrollBg.offsetHeight);
			}, 10);
		}
		me._scrollarea_1.ggScrollIntoView = function(posX, posY, width, height) {
			if (me._scrollarea_1.ggHorScrollVisible) {
				if (posX < 0) {
					var diffX = Math.floor(posX * me._scrollarea_1.ggHPercentVisible);
					me._scrollarea_1.ggScrollByXSmooth(diffX);
				} else if (posX + width > me._scrollarea_1.clientWidth - (me._scrollarea_1.ggVertScrollVisible ? 15 : 0)) {
					var diffX = Math.ceil(((posX + width) - (me._scrollarea_1.clientWidth - (me._scrollarea_1.ggVertScrollVisible ? 15 : 0))) * me._scrollarea_1.ggHPercentVisible);
					me._scrollarea_1.ggScrollByXSmooth(diffX);
				}
			}
			if (me._scrollarea_1.ggVertScrollVisible) {
				if (posY < 0) {
					var diffY = Math.floor(posY * me._scrollarea_1.ggVPercentVisible);
					me._scrollarea_1.ggScrollByYSmooth(diffY);
				} else if (posY + height > me._scrollarea_1.clientHeight - (me._scrollarea_1.ggHorScrollVisible ? 15 : 0)) {
					var diffY = Math.ceil(((posY + height) - (me._scrollarea_1.clientHeight - (me._scrollarea_1.ggHorScrollVisible ? 15 : 0))) * me._scrollarea_1.ggVPercentVisible);
					me._scrollarea_1.ggScrollByYSmooth(diffY);
				}
			}
		}
		me._scrollarea_1__content.mousetouchend = e => {
			let inertiaInterval = setInterval(function() {
				me._scrollarea_1.ggDragInertiaX *= 0.65;
				me._scrollarea_1.ggDragInertiaY *= 0.65;
				me._scrollarea_1.ggScrollByX(me._scrollarea_1.ggDragInertiaX);
				me._scrollarea_1.ggScrollByY(me._scrollarea_1.ggDragInertiaY);
				if (Math.abs(me._scrollarea_1.ggDragInertiaX) < 1.0 && Math.abs(me._scrollarea_1.ggDragInertiaY) < 1.0) {
					clearInterval(inertiaInterval);
				}
				}, 50);
			me._scrollarea_1__content.onmouseup = null;
			me._scrollarea_1__content.onmousemove = null;
			me._scrollarea_1__content.ontouchend = null;
			me._scrollarea_1__content.ontouchmove = null;
			me._scrollarea_1__content.onpointerup = null;
			me._scrollarea_1__content.onpointermove = null;
			setTimeout(function() { me._scrollarea_1.ggIsDragging = false; }, 100);
		}
		me._scrollarea_1__content.mousetouchmove = e => {
			e = e || window.event;
			e.preventDefault();
			var t = e.touches;
			var eventX = t ? t[0].clientX : e.clientX;
			var eventY = t ? t[0].clientY : e.clientY;
			if (Math.abs(eventX - me._scrollarea_1.ggDragStartX) > 10 || Math.abs(eventY - me._scrollarea_1.ggDragStartY) > 10) me._scrollarea_1.ggIsDragging = true;
			var diffX = (eventX - me._scrollarea_1.ggDragLastX) * me._scrollarea_1.ggHPercentVisible;
			var diffY = (eventY - me._scrollarea_1.ggDragLastY) * me._scrollarea_1.ggVPercentVisible;
			me._scrollarea_1.ggDragInertiaX = -diffX;
			me._scrollarea_1.ggDragInertiaY = -diffY;
			me._scrollarea_1.ggDragLastX = eventX;
			me._scrollarea_1.ggDragLastY = eventY;
			me._scrollarea_1.ggScrollByX(-diffX);
			me._scrollarea_1.ggScrollByY(-diffY);
		}
		me._scrollarea_1__content.mousetouchstart = e => {
			e = e || window.event;
			var t = e.touches;
			me._scrollarea_1.ggDragLastX = me._scrollarea_1.ggDragStartX = t ? t[0].clientX : e.clientX;
			me._scrollarea_1.ggDragLastY = me._scrollarea_1.ggDragStartY = t ? t[0].clientY : e.clientY;
			me._scrollarea_1__content.onmouseup = me._scrollarea_1__content.mousetouchend;
			me._scrollarea_1__content.ontouchend = me._scrollarea_1__content.mousetouchend;
			me._scrollarea_1__content.onmousemove = me._scrollarea_1__content.mousetouchmove;
			me._scrollarea_1__content.ontouchmove = me._scrollarea_1__content.mousetouchmove;
			if (player.getOS() == 1 && navigator.maxTouchPoints > 0) {
				me._scrollarea_1__content.onpointerup = me._scrollarea_1__content.ontouchend;
				me._scrollarea_1__content.onpointermove = me._scrollarea_1__content.ontouchmove;
			}
		}
		els.onmousedown = me._scrollarea_1__content.mousetouchstart;
		els.ontouchstart = me._scrollarea_1__content.mousetouchstart;
		if (player.getOS() == 1 && navigator.maxTouchPoints > 0) {
			els.onpointerdown = me._scrollarea_1__content.mousetouchstart;
		}
		elHorScrollBg = me._scrollarea_1__horScrollBg = document.createElement('div');
		el.appendChild(elHorScrollBg);
		elHorScrollBg.setAttribute('style', 'position: absolute; left: 0px; bottom: 0px; visibility: hidden; width: 210px; height: 15px; background-color: rgba(128,128,128,1); pointer-events: auto;');
		elHorScrollBg.className='ggskin ggskin_scrollarea_hscrollbg';
		elHorScrollFg = me._scrollarea_1__horScrollFg = document.createElement('div');
		elHorScrollBg.appendChild(elHorScrollFg);
		elHorScrollFg.className='ggskin ggskin_scrollarea_hscrollfg';
		elHorScrollFg.setAttribute('style', 'position: absolute; left: 0px; top: 0px; visibility: hidden; width: 210px; height: 15px; background-color: rgba(192,192,192,1); pointer-events: auto;');
		me._scrollarea_1.ggScrollPosX = 0;
		me._scrollarea_1.ggScrollPosXPercent = 0.0;
		elHorScrollFg.onmousedown = function(e) {
			if (player.getOS() == 1 && navigator.maxTouchPoints > 0) return;
			e = e || window.event;
			e.preventDefault();
			e.stopPropagation();
			me._scrollarea_1.ggDragLastX = e.clientX;
			document.onmouseup = function() {
				let inertiaInterval = setInterval(function() {
					me._scrollarea_1.ggDragInertiaX *= 0.65;
					me._scrollarea_1.ggScrollByX(me._scrollarea_1.ggDragInertiaX);
					if (Math.abs(me._scrollarea_1.ggDragInertiaX) < 1.0) {
						clearInterval(inertiaInterval);
					}
					}, 50);
				document.onmouseup = null;
				document.onmousemove = null;
			}
			document.onmousemove = function(e) {
				e = e || window.event;
				e.preventDefault();
				var diffX = e.clientX - me._scrollarea_1.ggDragLastX;
				me._scrollarea_1.ggDragInertiaX = diffX;
				me._scrollarea_1.ggDragLastX = e.clientX;
				me._scrollarea_1.ggScrollByX(diffX);
			}
		}
		elHorScrollFg.ontouchstart = function(e) {
			e = e || window.event;
			e.preventDefault();
			e.stopPropagation();
			var t = e.touches;
			me._scrollarea_1.ggDragLastX = t ? t[0].clientX : e.clientX;
			document.ontouchend = function() {
				let inertiaInterval = setInterval(function() {
					me._scrollarea_1.ggDragInertiaX *= 0.65;
					me._scrollarea_1.ggScrollByX(me._scrollarea_1.ggDragInertiaX);
					if (Math.abs(me._scrollarea_1.ggDragInertiaX) < 1.0) {
						clearInterval(inertiaInterval);
					}
					}, 50);
				document.ontouchend = null;
				document.ontouchmove = null;
				document.onpointerup = null;
				document.onpointermove = null;
			}
			if (player.getOS() == 1 && navigator.maxTouchPoints > 0) {
				document.onpointerup = document.ontouchend;
			}
			document.ontouchmove = function(e) {
				e = e || window.event;
				e.preventDefault();
				var t = e.touches;
				var diffX = (t ? t[0].clientX : e.clientX) - me._scrollarea_1.ggDragLastX;
				me._scrollarea_1.ggDragInertiaX = diffX;
				me._scrollarea_1.ggDragLastX = t ? t[0].clientX : e.clientX;
				me._scrollarea_1.ggScrollByX(diffX);
			}
			if (player.getOS() == 1 && navigator.maxTouchPoints > 0) {
				document.onpointermove = document.ontouchmove;
			}
		}
		if (player.getOS() == 1 && navigator.maxTouchPoints > 0) {
			elHorScrollFg.onpointerdown = elHorScrollFg.ontouchstart;
		}
		elHorScrollBg.onmousedown = function(e) {
			e = e || window.event;
			e.preventDefault();
			var diffX = me._scrollarea_1.ggScrollWidth;
			if (e.offsetX < me._scrollarea_1.ggScrollPosX) {
				diffX = diffX * -1;
			}
			me._scrollarea_1.ggScrollByXSmooth(diffX);
		}
		elHorScrollBg.ontouchstart = function(e) {
			e = e || window.event;
			e.preventDefault();
			e.stopPropagation();
			var t = e.touches;
			var rect = me._scrollarea_1__horScrollBg.getBoundingClientRect();
			var diffX = me._scrollarea_1.ggScrollWidth;
			if ((t[0].clientX - rect.left) < me._scrollarea_1.ggScrollPosX) {
				diffX = diffX * -1;
			}
			me._scrollarea_1.ggScrollByXSmooth(diffX);
		}
		el.addEventListener('wheel', function(e) {
			e.preventDefault();
			var wheelDelta = Math.sign(e.deltaX);
			me._scrollarea_1.ggScrollByXSmooth(30 * me._scrollarea_1.ggHPercentVisible * wheelDelta);
		});
		elVertScrollBg = me._scrollarea_1__vertScrollBg = document.createElement('div');
		el.appendChild(elVertScrollBg);
		elVertScrollBg.setAttribute('style', 'position: absolute; right: 0px; top: 0px; visibility: hidden; width: 15px; height: 365px; background-color: rgba(128,128,128,1); pointer-events: auto;');
		elVertScrollBg.className='ggskin ggskin_scrollarea_vscrollbg';
		elVertScrollFg = me._scrollarea_1__vertScrollFg = document.createElement('div');
		elVertScrollBg.appendChild(elVertScrollFg);
		elVertScrollFg.setAttribute('style', 'position: absolute; left: 0px; top: 0px; visibility: hidden; width: 15px; height: 365px; background-color: rgba(192,192,192,1); pointer-events: auto;');
		elVertScrollFg.className='ggskin ggskin_scrollarea_vscrollfg';
		me._scrollarea_1.ggScrollPosY = 0;
		me._scrollarea_1.ggScrollPosYPercent = 0.0;
		elVertScrollFg.onmousedown = function(e) {
			if (player.getOS() == 1 && navigator.maxTouchPoints > 0) return;
			e = e || window.event;
			e.preventDefault();
			e.stopPropagation();
			me._scrollarea_1.ggDragLastY = e.clientY;
			document.onmouseup = function() {
				let inertiaInterval = setInterval(function() {
					me._scrollarea_1.ggDragInertiaY *= 0.65;
					me._scrollarea_1.ggScrollByY(me._scrollarea_1.ggDragInertiaY);
					if (Math.abs(me._scrollarea_1.ggDragInertiaY) < 1.0) {
						clearInterval(inertiaInterval);
					}
					}, 50);
				document.onmouseup = null;
				document.onmousemove = null;
			}
			document.onmousemove = function(e) {
				e = e || window.event;
				e.preventDefault();
				var diffY = e.clientY - me._scrollarea_1.ggDragLastY;
				me._scrollarea_1.ggDragInertiaY = diffY;
				me._scrollarea_1.ggDragLastY = e.clientY;
				me._scrollarea_1.ggScrollByY(diffY);
			}
		}
		elVertScrollFg.ontouchstart = function(e) {
			e = e || window.event;
			e.preventDefault();
			e.stopPropagation();
			var t = e.touches;
			me._scrollarea_1.ggDragLastY = t ? t[0].clientY : e.clientY;
			document.ontouchend = function() {
				let inertiaInterval = setInterval(function() {
					me._scrollarea_1.ggDragInertiaY *= 0.65;
					me._scrollarea_1.ggScrollByY(me._scrollarea_1.ggDragInertiaY);
					if (Math.abs(me._scrollarea_1.ggDragInertiaY) < 1.0) {
						clearInterval(inertiaInterval);
					}
					}, 50);
				document.ontouchend = null;
				document.ontouchmove = null;
				document.onpointerup = null;
				document.onpointermove = null;
			}
			if (player.getOS() == 1 && navigator.maxTouchPoints > 0) {
				document.onpointerup = document.ontouchend;
			}
			document.ontouchmove = function(e) {
				e = e || window.event;
				e.preventDefault();
				var t = e.touches;
				var diffY = (t ? t[0].clientY : e.clientY) - me._scrollarea_1.ggDragLastY;
				me._scrollarea_1.ggDragInertiaY = diffY;
				me._scrollarea_1.ggDragLastY = t ? t[0].clientY : e.clientY;
				me._scrollarea_1.ggScrollByY(diffY);
			}
			if (player.getOS() == 1 && navigator.maxTouchPoints > 0) {
				document.onpointermove = document.ontouchmove;
			}
		}
		if (player.getOS() == 1 && navigator.maxTouchPoints > 0) {
			elVertScrollFg.onpointerdown = elVertScrollFg.ontouchstart;
		}
		elVertScrollBg.onmousedown = function(e) {
			e = e || window.event;
			e.preventDefault();
			var diffY = me._scrollarea_1.ggScrollHeight;
			if (e.offsetY < me._scrollarea_1.ggScrollPosY) {
				diffY = diffY * -1;
			}
			me._scrollarea_1.ggScrollByYSmooth(diffY);
		}
		elVertScrollBg.ontouchstart = function(e) {
			e = e || window.event;
			e.preventDefault();
			e.stopPropagation();
			var t = e.touches;
			var rect = me._scrollarea_1__vertScrollBg.getBoundingClientRect();
			var diffY = me._scrollarea_1.ggScrollHeight;
			if ((t[0].clientY - rect.top) < me._scrollarea_1.ggScrollPosY) {
				diffY = diffY * -1;
			}
			me._scrollarea_1.ggScrollByYSmooth(diffY);
		}
		el.addEventListener('wheel', function(e) {
			e.preventDefault();
			var wheelDelta = Math.sign(e.deltaY);
			me._scrollarea_1.ggScrollByYSmooth(30 * me._scrollarea_1.ggVPercentVisible * wheelDelta);
		});
		elCornerBg = me._scrollarea_1__cornerBg = document.createElement('div');
		el.appendChild(elCornerBg);
		elCornerBg.setAttribute('style', 'position: absolute; right: 0px; bottom: 0px; visibility: hidden; width: 15px; height: 15px; background-color: rgba(255,255,255,1);');
		elCornerBg.className='ggskin ggskin_scrollarea_scrollcorner';
		el.ggId="Scrollarea 1";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_scrollarea ";
		el.ggType='scrollarea';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='height : 365px;';
		hs+='left : 0px;';
		hs+='overflow : hidden;';
		hs+='position : absolute;';
		hs+='top : 0px;';
		hs+='visibility : inherit;';
		hs+='width : 210px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._scrollarea_1.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._scrollarea_1.ggUpdatePosition=function (useTransition) {
			{
				var horScrollWasVisible = this.ggHorScrollVisible;
				var vertScrollWasVisible = this.ggVertScrollVisible;
				this.ggContent.style.left = '0px';
				this.ggContent.style.top = '0px';
				this.ggContentLeftOffset = 0;
				this.ggContentTopOffset = 0;
				var offsetWidthWithScale = this.getBoundingClientRect().width;
				var offsetHeightWithScale = this.getBoundingClientRect().height;
				var domRectContent = this.ggContent.getBoundingClientRect();
				var minX = 0;
				var minY = 0;
				var maxX = 0;
				var maxY = 0;
				var stack=[];
				stack.push(this.ggContent);
				while(stack.length>0) {
					var e=stack.pop();
					if (e!=this.ggContent && e.getBoundingClientRect && e.style['display']!='none' && (e.offsetWidth != 0 || e.offsetHeight != 0)) {
						var domRectChild = e.getBoundingClientRect();
						var diffX = domRectChild.left - domRectContent.left;
						minX = Math.min(minX, diffX);
						maxX = Math.max(maxX, diffX + domRectChild.width);
						var diffY = domRectChild.top - domRectContent.top;
						minY = Math.min(minY, diffY);
						maxY = Math.max(maxY, diffY + domRectChild.height);
					}
					if (e.hasChildNodes() && e.style['display']!='none' && e.style['overflow']!='hidden') {
						for(var i=0;i<e.childNodes.length;i++) {
							stack.push(e.childNodes[i]);
						}
					}
				}
				if (minX < 0) this.ggContentLeftOffset = -minX;
				if (minY < 0) this.ggContentTopOffset = -minY;
				this.ggContent.style.left = this.ggContentLeftOffset + 'px';
				this.ggContent.style.top = this.ggContentTopOffset + 'px';
				var contentWidth = maxX - minX;
				this.ggContent.style.width = contentWidth + 'px';
				var contentHeight = maxY - minY;
				this.ggContent.style.height = contentHeight + 'px';
			var scaleX = this.getBoundingClientRect().width / this.offsetWidth;
				this.ggContentWidth = contentWidth / scaleX;
			var scaleY = this.getBoundingClientRect().height / this.offsetHeight;
				this.ggContentHeight = contentHeight / scaleY;
				this.ggContent.style.left = -(Math.round(me._scrollarea_1.ggScrollPosX / me._scrollarea_1.ggHPercentVisible)) + this.ggContentLeftOffset + 'px';
				this.ggContent.style.marginLeft = '0px';
				this.ggContent.style.top = -(Math.round(me._scrollarea_1.ggScrollPosY / me._scrollarea_1.ggVPercentVisible)) + this.ggContentTopOffset + 'px';
				this.ggContent.style.marginTop = '0px';
				if (contentWidth > Math.ceil(offsetWidthWithScale)) {
					me._scrollarea_1__horScrollBg.style.visibility = 'inherit';
					me._scrollarea_1__horScrollFg.style.visibility = 'inherit';
					me._scrollarea_1.ggHorScrollVisible = true;
				} else {
					me._scrollarea_1__horScrollBg.style.visibility = 'hidden';
					me._scrollarea_1__horScrollFg.style.visibility = 'hidden';
					me._scrollarea_1.ggHorScrollVisible = false;
				}
				if ((me._scrollarea_1.ggHorScrollVisible && contentHeight > this.clientHeight - 15) || (!me._scrollarea_1.ggHorScrollVisible && contentHeight > this.clientHeight)) {
					me._scrollarea_1__vertScrollBg.style.visibility = 'inherit';
					me._scrollarea_1__vertScrollFg.style.visibility = 'inherit';
					me._scrollarea_1.ggVertScrollVisible = true;
					if (!me._scrollarea_1.ggHorScrollVisible && (contentWidth > offsetWidthWithScale - me._scrollarea_1__vertScrollBg.getBoundingClientRect().width)) {
						me._scrollarea_1__horScrollBg.style.visibility = 'inherit';
						me._scrollarea_1__horScrollFg.style.visibility = 'inherit';
						me._scrollarea_1.ggHorScrollVisible = true;
					}
				} else {
					me._scrollarea_1__vertScrollBg.style.visibility = 'hidden';
					me._scrollarea_1__vertScrollFg.style.visibility = 'hidden';
					me._scrollarea_1.ggVertScrollVisible = false;
				}
				if(me._scrollarea_1.ggHorScrollVisible) {
					me._scrollarea_1.ggAvailableHeight = me._scrollarea_1.clientHeight - 15;
					if (me._scrollarea_1.ggVertScrollVisible) {
						me._scrollarea_1.ggAvailableWidth = me._scrollarea_1.clientWidth - 15;
						me._scrollarea_1.ggAvailableWidthWithScale = me._scrollarea_1.getBoundingClientRect().width - me._scrollarea_1__horScrollBg.getBoundingClientRect().height;
					} else {
						me._scrollarea_1.ggAvailableWidth = me._scrollarea_1.clientWidth;
						me._scrollarea_1.ggAvailableWidthWithScale = me._scrollarea_1.getBoundingClientRect().width;
					}
					me._scrollarea_1__horScrollBg.style.width = me._scrollarea_1.ggAvailableWidth + 'px';
					me._scrollarea_1.ggHPercentVisible = contentWidth != 0 ? me._scrollarea_1.ggAvailableWidthWithScale / contentWidth : 0.0;
					if (me._scrollarea_1.ggHPercentVisible > 1.0) me._scrollarea_1.ggHPercentVisible = 1.0;
					me._scrollarea_1.ggScrollWidth = Math.round(me._scrollarea_1__horScrollBg.offsetWidth * me._scrollarea_1.ggHPercentVisible);
					me._scrollarea_1__horScrollFg.style.width = me._scrollarea_1.ggScrollWidth + 'px';
					me._scrollarea_1.ggScrollPosX = me._scrollarea_1.ggScrollPosXPercent * me._scrollarea_1.ggAvailableWidth;
					me._scrollarea_1.ggScrollPosX = Math.min(me._scrollarea_1.ggScrollPosX, me._scrollarea_1__horScrollBg.offsetWidth - me._scrollarea_1__horScrollFg.offsetWidth);
					me._scrollarea_1__horScrollFg.style.left = me._scrollarea_1.ggScrollPosX + 'px';
					if (me._scrollarea_1.ggHPercentVisible < 1.0) {
						let percentScrolled = me._scrollarea_1.ggScrollPosX / (me._scrollarea_1__horScrollBg.offsetWidth - me._scrollarea_1__horScrollFg.offsetWidth);
						me._scrollarea_1__content.style.left = -(Math.round((me._scrollarea_1.ggContentWidth * (1.0 - me._scrollarea_1.ggHPercentVisible)) * percentScrolled)) + this.ggContentLeftOffset + 'px';
					}
				} else {
					me._scrollarea_1.ggAvailableHeight = me._scrollarea_1.clientHeight;
					me._scrollarea_1.ggScrollPosX = 0;
					me._scrollarea_1.ggScrollPosXPercent = 0.0;
					me._scrollarea_1__content.style.left = this.ggContentLeftOffset + 'px';
				}
				if(me._scrollarea_1.ggVertScrollVisible) {
					me._scrollarea_1.ggAvailableWidth = me._scrollarea_1.clientWidth - 15;
					if (me._scrollarea_1.ggHorScrollVisible) {
						me._scrollarea_1.ggAvailableHeight = me._scrollarea_1.clientHeight - 15;
						me._scrollarea_1.ggAvailableHeightWithScale = me._scrollarea_1.getBoundingClientRect().height - me._scrollarea_1__vertScrollBg.getBoundingClientRect().width;
						me._scrollarea_1__cornerBg.style.visibility = 'inherit';
					} else {
						me._scrollarea_1.ggAvailableHeight = me._scrollarea_1.clientHeight;
						me._scrollarea_1.ggAvailableHeightWithScale = me._scrollarea_1.getBoundingClientRect().height;
						me._scrollarea_1__cornerBg.style.visibility = 'hidden';
					}
					me._scrollarea_1__vertScrollBg.style.height = me._scrollarea_1.ggAvailableHeight + 'px';
					me._scrollarea_1.ggVPercentVisible = contentHeight != 0 ? me._scrollarea_1.ggAvailableHeightWithScale / contentHeight : 0.0;
					if (me._scrollarea_1.ggVPercentVisible > 1.0) me._scrollarea_1.ggVPercentVisible = 1.0;
					me._scrollarea_1.ggScrollHeight =  Math.round(me._scrollarea_1__vertScrollBg.offsetHeight * me._scrollarea_1.ggVPercentVisible);
					me._scrollarea_1__vertScrollFg.style.height = me._scrollarea_1.ggScrollHeight + 'px';
					me._scrollarea_1.ggScrollPosY = me._scrollarea_1.ggScrollPosYPercent * me._scrollarea_1.ggAvailableHeight;
					me._scrollarea_1.ggScrollPosY = Math.min(me._scrollarea_1.ggScrollPosY, me._scrollarea_1__vertScrollBg.offsetHeight - me._scrollarea_1__vertScrollFg.offsetHeight);
					me._scrollarea_1__vertScrollFg.style.top = me._scrollarea_1.ggScrollPosY + 'px';
					if (me._scrollarea_1.ggVPercentVisible < 1.0) {
						let percentScrolled = me._scrollarea_1.ggScrollPosY / (me._scrollarea_1__vertScrollBg.offsetHeight - me._scrollarea_1__vertScrollFg.offsetHeight);
						me._scrollarea_1__content.style.top = -(Math.round((me._scrollarea_1.ggContentHeight * (1.0 - me._scrollarea_1.ggVPercentVisible)) * percentScrolled)) + me._scrollarea_1.ggContentTopOffset + 'px';
					}
				} else {
					me._scrollarea_1.ggAvailableWidth = me._scrollarea_1.clientWidth;
					me._scrollarea_1.ggScrollPosY = 0;
					me._scrollarea_1.ggScrollPosYPercent = 0.0;
					me._scrollarea_1__content.style.top = this.ggContentTopOffset + 'px';
					me._scrollarea_1__cornerBg.style.visibility = 'hidden';
				}
				if(horScrollWasVisible != me._scrollarea_1.ggHorScrollVisible || vertScrollWasVisible != me._scrollarea_1.ggVertScrollVisible) {
					skin.updateSize(me._scrollarea_1);
					me._scrollarea_1.ggUpdatePosition();
				}
			}
		}
		el=me._cloner_1=document.createElement('div');
		el.isDragging = function() {
			let scrollerParent = me._cloner_1;
			while ((scrollerParent = scrollerParent.parentNode) != null) {
				if (scrollerParent.hasOwnProperty('ggIsDragging') && scrollerParent.ggIsDragging == true) return true;
			}
			return false;
		}
		el.ggNumRepeat = 1;
		el.ggNumRows = 0;
		el.ggNumCols = 0;
		el.ggCloneOffset = 0;
		el.ggCloneOffsetChanged = false;
		el.ggWidth = 210;
		el.ggHeight = 36;
		el.ggUpdating = false;
		el.ggFilter = [];
		el.ggFilterHsSkinId = '';
		el.ggInstances = [];
		el.ggNumFilterPassed = 0;
		el.getFilteredNodes = function(tourNodes, filter) {
			var filteredNodes = [];
			for (var i = 0; i < tourNodes.length; i++) {
				var nodeId = tourNodes[i];
				var passed = true;
				var nodeData = player.getNodeUserdata(nodeId);
				if (filter.length > 0) {
					for (var j=0; j < filter.length; j++) {
						if (nodeData['tags'].indexOf(filter[j].trim()) == -1) passed = false;
					}
				}
				if (passed) {
					filteredNodes.push(nodeId);
				}
			}
			return filteredNodes;
		}
		el.ggUpdate = function(filter) {
			if(me._cloner_1.ggUpdating == true) return;
			me._cloner_1.ggUpdating = true;
			var el=me._cloner_1;
			var curNumCols = 0;
			curNumCols = me._cloner_1.ggNumRepeat;
			if (curNumCols < 1) curNumCols = 1;
			if (typeof filter=='object') {
				el.ggFilter = filter;
			} else {
				filter = el.ggFilter;
			};
			if (me.ggTag) filter.push(me.ggTag);
			filter=filter.sort();
			if ((el.ggNumCols == curNumCols) && (el.ggInstances.length > 0) && (filter.length === el.ggCurrentFilter.length) && (filter.every(function(value, index) { return value === el.ggCurrentFilter[index] }) )) {
				me._cloner_1.ggUpdating = false;
				return;
			} else {
				el.ggNumRows = 1;
				el.ggNumCols = curNumCols;
			var centerOffsetHor = 0;
			var centerOffsetVert = 0;
				me._cloner_1.ggCloneOffsetChanged = false;
			}
			el.ggCurrentFilter = filter;
			el.ggInstances = [];
			if (el.hasChildNodes() == true) {
				while (el.firstChild) {
					el.removeChild(el.firstChild);
				}
			}
			var tourNodes = player.getNodeIds();
			var row = 0;
			var column = 0;
			var currentIndex = 0;
			var keepCloning = true;
			tourNodes = me._cloner_1.getFilteredNodes(tourNodes, filter);
			me._cloner_1.ggNumFilterPassed = tourNodes.length;
			for (var i = 0; i < tourNodes.length; i++) {
				var nodeId = tourNodes[i];
				var nodeData = player.getNodeUserdata(nodeId);
				if (!keepCloning || i < me._cloner_1.ggCloneOffset) continue;
				var parameter={};
				parameter.top = centerOffsetVert + (row * me._cloner_1.ggHeight) + 'px';
				parameter.left = centerOffsetHor + (column * me._cloner_1.ggWidth) + 'px';
				parameter.width=me._cloner_1.ggWidth + 'px';
				parameter.height=me._cloner_1.ggHeight + 'px';
				parameter.index=currentIndex;
				parameter.title=nodeData['title'];
				var inst = new SkinCloner_cloner_1_Class(nodeId, me, el, parameter);
				currentIndex++;
				el.ggInstances.push(inst);
				el.appendChild(inst.__div);
				inst.__div.ggObj=inst;
				skin.updateSize(inst.__div);
				column++;
				if (column >= el.ggNumCols) {
					column = 0;
					row++;
					el.ggNumRows++;
				}
			}
			me._cloner_1.ggNodeCount = me._cloner_1.ggNumFilterPassed;
			me._cloner_1.ggUpdating = false;
			player.triggerEvent('clonerchanged');
			if (me._cloner_1.parentNode && me._cloner_1.parentNode.classList.contains('ggskin_subelement') && me._cloner_1.parentNode.parentNode.classList.contains('ggskin_scrollarea')) me._cloner_1.parentNode.parentNode.ggUpdatePosition();
		}
		el.ggFilter = [];
		el.ggId="Cloner 1";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_cloner ";
		el.ggType='cloner';
		hs ='';
		hs+='height : 36px;';
		hs+='left : 0px;';
		hs+='overflow : visible;';
		hs+='position : absolute;';
		hs+='top : 0px;';
		hs+='visibility : inherit;';
		hs+='width : 210px;';
		hs+='pointer-events:none;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._cloner_1.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._cloner_1.ggUpdateConditionNodeChange=function () {
			var cnode=player.getCurrentNode();
			for(var i=0; i<me._cloner_1.childNodes.length; i++) {
				var child=me._cloner_1.childNodes[i];
				if (child.ggObj && child.ggObj.ggNodeId==cnode) {
			        var childOffX = child.offsetLeft;
			        var childOffY = child.offsetTop;
					var p = child.parentElement;
			        while (p != null && p!==this.divSkin) {
						if (p.ggType && p.ggType == 'scrollarea') {
							p.ggScrollIntoView(childOffX, childOffY, child.clientWidth, child.clientHeight);
						}
						childOffX += p.offsetLeft;
						childOffY += p.offsetTop;
						p = p.parentElement;
					}
				}
			}
		}
		me._cloner_1.ggUpdatePosition=function (useTransition) {
			me._cloner_1.ggUpdate();
		}
		me._scrollarea_1__content.appendChild(me._cloner_1);
		me._menu_botoes_desk.appendChild(me._scrollarea_1);
		el=me._line=document.createElement('div');
		el.ggId="Line";
		el.ggDy=174;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #0d0d0d;';
		hs+='border : 0px solid #000000;';
		hs+='cursor : default;';
		hs+='height : 3px;';
		hs+='left : 0px;';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((3px + 0px) / 2) + 174px);';
		hs+='visibility : inherit;';
		hs+='width : 211px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._line.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._line.ggUpdatePosition=function (useTransition) {
		}
		me._menu_botoes_desk.appendChild(me._line);
		me.divSkin.appendChild(me._menu_botoes_desk);
		el=me._barra_inferior_hibrido=document.createElement('div');
		el.ggId="BARRA_INFERIOR_HIBRIDO";
		el.ggDx=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #f26513;';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 10px 10px 0px 0px;';
		hs+='bottom : 0px;';
		hs+='cursor : default;';
		hs+='height : 20px;';
		hs+='left : calc(50% - ((70% + 0px) / 2) + 0px);';
		hs+='opacity : 0;';
		hs+='position : absolute;';
		hs+='visibility : hidden;';
		hs+='width : 70%;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._barra_inferior_hibrido.ggIsActive=function() {
			return false;
		}
		el.ggElementNodeId=function() {
			return player.getCurrentNode();
		}
		me._barra_inferior_hibrido.logicBlock_size = function() {
			var newLogicStateSize;
			if (
				((player.getViewerSize().width <= 600))
			)
			{
				newLogicStateSize = 0;
			}
			else {
				newLogicStateSize = -1;
			}
			if (me._barra_inferior_hibrido.ggCurrentLogicStateSize != newLogicStateSize) {
				me._barra_inferior_hibrido.ggCurrentLogicStateSize = newLogicStateSize;
				me._barra_inferior_hibrido.style.transition='width 0s, height 0s, opacity 1000ms ease 4000ms';
				if (me._barra_inferior_hibrido.ggCurrentLogicStateSize == 0) {
					me._barra_inferior_hibrido.style.width='70%';
					me._barra_inferior_hibrido.style.height='10px';
					me._barra_inferior_hibrido.style.left = 'calc(50% - (70% / 2))';
					skin.updateSize(me._barra_inferior_hibrido);
				}
				else {
					me._barra_inferior_hibrido.style.width='70%';
					me._barra_inferior_hibrido.style.height='20px';
					me._barra_inferior_hibrido.style.left = 'calc(50% - (70% / 2))';
					skin.updateSize(me._barra_inferior_hibrido);
				}
			}
		}
		me._barra_inferior_hibrido.logicBlock_size();
		me._barra_inferior_hibrido.logicBlock_alpha = function() {
			var newLogicStateAlpha;
			if (
				((player.getVariableValue('vis_inicial') == true))
			)
			{
				newLogicStateAlpha = 0;
			}
			else {
				newLogicStateAlpha = -1;
			}
			if (me._barra_inferior_hibrido.ggCurrentLogicStateAlpha != newLogicStateAlpha) {
				me._barra_inferior_hibrido.ggCurrentLogicStateAlpha = newLogicStateAlpha;
				me._barra_inferior_hibrido.style.transition='width 0s, height 0s, opacity 1000ms ease 4000ms';
				if (me._barra_inferior_hibrido.ggCurrentLogicStateAlpha == 0) {
					me._barra_inferior_hibrido.style.visibility=me._barra_inferior_hibrido.ggVisible?'inherit':'hidden';
					me._barra_inferior_hibrido.style.opacity=1;
				}
				else {
					setTimeout(function() { if (me._barra_inferior_hibrido.style.opacity == 0.0) { me._barra_inferior_hibrido.style.visibility="hidden"; } }, 5005);
					me._barra_inferior_hibrido.style.opacity=0;
				}
			}
		}
		me._barra_inferior_hibrido.logicBlock_alpha();
		me._barra_inferior_hibrido.ggUpdatePosition=function (useTransition) {
		}
		me.divSkin.appendChild(me._barra_inferior_hibrido);
		el=me._bt_redessociais_hibrido=document.createElement('div');
		el.ggId="BT_REDESSOCIAIS_HIBRIDO";
		el.ggDx=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_container ";
		el.ggType='container';
		hs ='';
		hs+='bottom : 30px;';
		hs+='height : 41px;';
		hs+='left : calc(50% - ((128px + 0px) / 2) + 0px);';
		hs+='opacity : 0;';
		hs+='position : absolute;';
		hs+='visibility : hidden;';
		hs+='width : 128px;';
		hs+='pointer-events:none;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._bt_redessociais_hibrido.ggIsActive=function() {
			return false;
		}
		el.ggElementNodeId=function() {
			return player.getCurrentNode();
		}
		me._bt_redessociais_hibrido.logicBlock_position = function() {
			var newLogicStatePosition;
			if (
				((player.getViewerSize().width < 600))
			)
			{
				newLogicStatePosition = 0;
			}
			else {
				newLogicStatePosition = -1;
			}
			if (me._bt_redessociais_hibrido.ggCurrentLogicStatePosition != newLogicStatePosition) {
				me._bt_redessociais_hibrido.ggCurrentLogicStatePosition = newLogicStatePosition;
				me._bt_redessociais_hibrido.style.transition='left 0s, bottom 0s, opacity 1000ms ease 4000ms';
				if (me._bt_redessociais_hibrido.ggCurrentLogicStatePosition == 0) {
					me._bt_redessociais_hibrido.style.left = 'calc(50% - (128px / 2))';
					me._bt_redessociais_hibrido.style.bottom='20px';
				}
				else {
					me._bt_redessociais_hibrido.style.left='calc(50% - ((128px + 0px) / 2) + 0px)';
					me._bt_redessociais_hibrido.style.bottom='30px';
				}
			}
		}
		me._bt_redessociais_hibrido.logicBlock_position();
		me._bt_redessociais_hibrido.logicBlock_alpha = function() {
			var newLogicStateAlpha;
			if (
				((player.getVariableValue('vis_inicial') == true))
			)
			{
				newLogicStateAlpha = 0;
			}
			else {
				newLogicStateAlpha = -1;
			}
			if (me._bt_redessociais_hibrido.ggCurrentLogicStateAlpha != newLogicStateAlpha) {
				me._bt_redessociais_hibrido.ggCurrentLogicStateAlpha = newLogicStateAlpha;
				me._bt_redessociais_hibrido.style.transition='left 0s, bottom 0s, opacity 1000ms ease 4000ms';
				if (me._bt_redessociais_hibrido.ggCurrentLogicStateAlpha == 0) {
					me._bt_redessociais_hibrido.style.visibility=me._bt_redessociais_hibrido.ggVisible?'inherit':'hidden';
					me._bt_redessociais_hibrido.style.opacity=1;
				}
				else {
					setTimeout(function() { if (me._bt_redessociais_hibrido.style.opacity == 0.0) { me._bt_redessociais_hibrido.style.visibility="hidden"; } }, 5005);
					me._bt_redessociais_hibrido.style.opacity=0;
				}
			}
		}
		me._bt_redessociais_hibrido.logicBlock_alpha();
		me._bt_redessociais_hibrido.ggUpdatePosition=function (useTransition) {
		}
		el=me._icwhats=document.createElement('div');
		el.ggId="IC-WHATS";
		el.ggDx=45;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='border : 2px solid #ffffff;';
		hs+='border-radius : 5px;';
		hs+='bottom : 0px;';
		hs+='cursor : pointer;';
		hs+='height : 30px;';
		hs+='left : calc(50% - ((30px + 4px) / 2) + 45px);';
		hs+='position : absolute;';
		hs+='visibility : inherit;';
		hs+='width : 30px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._icwhats.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._icwhats.logicBlock_position = function() {
			var newLogicStatePosition;
			if (
				((me.elementMouseOver['icwhats'] == true))
			)
			{
				newLogicStatePosition = 0;
			}
			else {
				newLogicStatePosition = -1;
			}
			if (me._icwhats.ggCurrentLogicStatePosition != newLogicStatePosition) {
				me._icwhats.ggCurrentLogicStatePosition = newLogicStatePosition;
				me._icwhats.style.transition='left 300ms ease 0ms, bottom 300ms ease 0ms, background-color 300ms ease 0ms';
				if (me._icwhats.ggCurrentLogicStatePosition == 0) {
					me._icwhats.style.left = 'calc(50% - (30px / 2) + (4px / 2) + 41px)';
					me._icwhats.style.bottom='10px';
				}
				else {
					me._icwhats.style.left='calc(50% - ((30px + 4px) / 2) + 45px)';
					me._icwhats.style.bottom='0px';
				}
			}
		}
		me._icwhats.logicBlock_position();
		me._icwhats.logicBlock_backgroundcolor = function() {
			var newLogicStateBackgroundColor;
			if (
				((me.elementMouseOver['icwhats'] == true))
			)
			{
				newLogicStateBackgroundColor = 0;
			}
			else {
				newLogicStateBackgroundColor = -1;
			}
			if (me._icwhats.ggCurrentLogicStateBackgroundColor != newLogicStateBackgroundColor) {
				me._icwhats.ggCurrentLogicStateBackgroundColor = newLogicStateBackgroundColor;
				me._icwhats.style.transition='left 300ms ease 0ms, bottom 300ms ease 0ms, background-color 300ms ease 0ms';
				if (me._icwhats.ggCurrentLogicStateBackgroundColor == 0) {
					me._icwhats.style.backgroundColor="rgba(242,101,19,1)";
				}
				else {
					me._icwhats.style.backgroundColor="rgba(255,255,255,0)";
				}
			}
		}
		me._icwhats.logicBlock_backgroundcolor();
		me._icwhats.onclick=function (e) {
			player.openUrl("https:\/\/wa.me\/5595991207255?text=Ol%C3%A1%2C+Vim+atr%C3%A1ves+do+Tour+Virtual+e+gostaria+de+mais+informa%C3%A7%C3%B5es%21","_blank");
		}
		me._icwhats.onmouseover=function (e) {
			me.elementMouseOver['icwhats']=true;
			me._icwhats.logicBlock_position();
			me._icwhats.logicBlock_backgroundcolor();
		}
		me._icwhats.onmouseout=function (e) {
			me.elementMouseOver['icwhats']=false;
			me._icwhats.logicBlock_position();
			me._icwhats.logicBlock_backgroundcolor();
		}
		me._icwhats.ggUpdatePosition=function (useTransition) {
		}
		el=me._image_5=document.createElement('div');
		els=me._image_5__img=document.createElement('img');
		els.className='ggskin ggskin_image_5';
		hs='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAhOAAAITgGMMQDsAAAHAmlUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4gPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iQWRvYmUgWE1QIENvcmUgOS4xLWMwMDIgNzkuZjM1NGVmYywgMjAyMy8xMS8wOS0xMjo0MDoyNyAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YW'+
			'JvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczpkYz0iaHR0cDovL3B1cmwub3JnL2RjL2VsZW1lbnRzLzEuMS8iIHhtbG5zOnBob3Rvc2hvcD0iaHR0cDovL25zLmFkb2JlLmNvbS9waG90b3Nob3AvMS4wLyIgeG1sbnM6eG1wTU09Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9tbS8iIHhtbG5zOnN0RXZ0PSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvc1R5cGUvUmVzb3VyY2VFdmVudCMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIDI1LjEgKDIwMjMwOTI2Lm0uMjM0MyAxMjdjZjc5KSAgKFdpbmRvd3MpIiB4bXA6Q3Jl'+
			'YXRlRGF0ZT0iMjAyMy0xMC0wMlQxMzoyMzoyNy0wMzowMCIgeG1wOk1vZGlmeURhdGU9IjIwMjQtMDEtMTRUMTU6Mzg6MzctMDM6MDAiIHhtcDpNZXRhZGF0YURhdGU9IjIwMjQtMDEtMTRUMTU6Mzg6MzctMDM6MDAiIGRjOmZvcm1hdD0iaW1hZ2UvcG5nIiBwaG90b3Nob3A6Q29sb3JNb2RlPSIzIiB4bXBNTTpJbnN0YW5jZUlEPSJ4bXAuaWlkOjRlYzUyY2Q1LWFlMDQtOGY0OS1iNjQyLTAxZWQxZTFlMjM5ZCIgeG1wTU06RG9jdW1lbnRJRD0iYWRvYmU6ZG9jaWQ6cGhvdG9zaG9wOjI1NWM2ZmE3LTU5OTYtM2Y0My1iMDhmLTgzOWY4NzZmNDViNyIgeG1wTU06T3JpZ2luYWxEb2N1bWVudElEPS'+
			'J4bXAuZGlkOjQwMzNmMTM5LWExMzUtOWM0Mi05MmQ3LWU5NTJlNTg1YmRjZiI+IDx4bXBNTTpIaXN0b3J5PiA8cmRmOlNlcT4gPHJkZjpsaSBzdEV2dDphY3Rpb249ImNyZWF0ZWQiIHN0RXZ0Omluc3RhbmNlSUQ9InhtcC5paWQ6NDAzM2YxMzktYTEzNS05YzQyLTkyZDctZTk1MmU1ODViZGNmIiBzdEV2dDp3aGVuPSIyMDIzLTEwLTAyVDEzOjIzOjI3LTAzOjAwIiBzdEV2dDpzb2Z0d2FyZUFnZW50PSJBZG9iZSBQaG90b3Nob3AgMjUuMSAoMjAyMzA5MjYubS4yMzQzIDEyN2NmNzkpICAoV2luZG93cykiLz4gPHJkZjpsaSBzdEV2dDphY3Rpb249InNhdmVkIiBzdEV2dDppbnN0YW5jZUlEPSJ4'+
			'bXAuaWlkOjk5YTMzNzQzLWEyYmItODk0MC1hOTc4LWU0NmFjZTZmOTQwZCIgc3RFdnQ6d2hlbj0iMjAyMy0xMC0wMlQxMzoyNDowNy0wMzowMCIgc3RFdnQ6c29mdHdhcmVBZ2VudD0iQWRvYmUgUGhvdG9zaG9wIDI1LjEgKDIwMjMwOTI2Lm0uMjM0MyAxMjdjZjc5KSAgKFdpbmRvd3MpIiBzdEV2dDpjaGFuZ2VkPSIvIi8+IDxyZGY6bGkgc3RFdnQ6YWN0aW9uPSJzYXZlZCIgc3RFdnQ6aW5zdGFuY2VJRD0ieG1wLmlpZDo0ZWM1MmNkNS1hZTA0LThmNDktYjY0Mi0wMWVkMWUxZTIzOWQiIHN0RXZ0OndoZW49IjIwMjQtMDEtMTRUMTU6Mzg6MzctMDM6MDAiIHN0RXZ0OnNvZnR3YXJlQWdlbnQ9Ik'+
			'Fkb2JlIFBob3Rvc2hvcCAyNS41ICgyMDI0MDExMS5tLjI0NjIgZTgxZGYwMykgIChXaW5kb3dzKSIgc3RFdnQ6Y2hhbmdlZD0iLyIvPiA8L3JkZjpTZXE+IDwveG1wTU06SGlzdG9yeT4gPC9yZGY6RGVzY3JpcHRpb24+IDwvcmRmOlJERj4gPC94OnhtcG1ldGE+IDw/eHBhY2tldCBlbmQ9InIiPz5VgiAEAAAG8ElEQVR4nOWbZ4wVVRiGHxBRKQooC7JYQCxRUSnGYCQhUTaIipsYYiw/1CzWHxawBGNijLFgxBoFYyWGxBbXQhMSxAZqsGALKkRBUKyLAiplX3+ce2F2+M7Mmblz76K+yZe998xX373nnDnnzHSQxP8ZnWocrw44EOgD7AfsDXQE/gBagJ+A1SXZVouEakXAYOC40t+BQF9gX6ArjoBN7CBg'+
			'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';
		els.setAttribute('src',hs);
		els.ggNormalSrc=hs;
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els.className='ggskin ggskin_image';
		els['ondragstart']=function() { return false; };
		player.checkLoaded.push(els);
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Image 5";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_image ";
		el.ggType='image';
		hs ='';
		hs+='height : 20px;';
		hs+='left : calc(50% - ((20px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((20px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 20px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._image_5.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._image_5.ggUpdatePosition=function (useTransition) {
		}
		me._icwhats.appendChild(me._image_5);
		me._bt_redessociais_hibrido.appendChild(me._icwhats);
		el=me._icinsta=document.createElement('div');
		el.ggId="IC-INSTA";
		el.ggDx=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='border : 2px solid #ffffff;';
		hs+='border-radius : 5px;';
		hs+='bottom : 0px;';
		hs+='cursor : pointer;';
		hs+='height : 30px;';
		hs+='left : calc(50% - ((30px + 4px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='visibility : inherit;';
		hs+='width : 30px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._icinsta.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._icinsta.logicBlock_position = function() {
			var newLogicStatePosition;
			if (
				((me.elementMouseOver['icinsta'] == true))
			)
			{
				newLogicStatePosition = 0;
			}
			else {
				newLogicStatePosition = -1;
			}
			if (me._icinsta.ggCurrentLogicStatePosition != newLogicStatePosition) {
				me._icinsta.ggCurrentLogicStatePosition = newLogicStatePosition;
				me._icinsta.style.transition='left 300ms ease 0ms, bottom 300ms ease 0ms, background-color 300ms ease 0ms';
				if (me._icinsta.ggCurrentLogicStatePosition == 0) {
					me._icinsta.style.left = 'calc(50% - (30px / 2) + (4px / 2) + -4px)';
					me._icinsta.style.bottom='10px';
				}
				else {
					me._icinsta.style.left='calc(50% - ((30px + 4px) / 2) + 0px)';
					me._icinsta.style.bottom='0px';
				}
			}
		}
		me._icinsta.logicBlock_position();
		me._icinsta.logicBlock_backgroundcolor = function() {
			var newLogicStateBackgroundColor;
			if (
				((me.elementMouseOver['icinsta'] == true))
			)
			{
				newLogicStateBackgroundColor = 0;
			}
			else {
				newLogicStateBackgroundColor = -1;
			}
			if (me._icinsta.ggCurrentLogicStateBackgroundColor != newLogicStateBackgroundColor) {
				me._icinsta.ggCurrentLogicStateBackgroundColor = newLogicStateBackgroundColor;
				me._icinsta.style.transition='left 300ms ease 0ms, bottom 300ms ease 0ms, background-color 300ms ease 0ms';
				if (me._icinsta.ggCurrentLogicStateBackgroundColor == 0) {
					me._icinsta.style.backgroundColor="rgba(242,101,19,1)";
				}
				else {
					me._icinsta.style.backgroundColor="rgba(255,255,255,0)";
				}
			}
		}
		me._icinsta.logicBlock_backgroundcolor();
		me._icinsta.onclick=function (e) {
			player.openUrl("https:\/\/www.instagram.com\/academia_lifepower\/","_blank");
		}
		me._icinsta.onmouseover=function (e) {
			me.elementMouseOver['icinsta']=true;
			me._icinsta.logicBlock_position();
			me._icinsta.logicBlock_backgroundcolor();
		}
		me._icinsta.onmouseout=function (e) {
			me.elementMouseOver['icinsta']=false;
			me._icinsta.logicBlock_position();
			me._icinsta.logicBlock_backgroundcolor();
		}
		me._icinsta.ggUpdatePosition=function (useTransition) {
		}
		el=me._image_4=document.createElement('div');
		els=me._image_4__img=document.createElement('img');
		els.className='ggskin ggskin_image_4';
		hs='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAOxAAADsQH1g+1JAAAGDGlUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4gPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iQWRvYmUgWE1QIENvcmUgOS4xLWMwMDIgNzkuZjM1NGVmYywgMjAyMy8xMS8wOS0xMjo0MDoyNyAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YW'+
			'JvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczpkYz0iaHR0cDovL3B1cmwub3JnL2RjL2VsZW1lbnRzLzEuMS8iIHhtbG5zOnBob3Rvc2hvcD0iaHR0cDovL25zLmFkb2JlLmNvbS9waG90b3Nob3AvMS4wLyIgeG1sbnM6eG1wTU09Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9tbS8iIHhtbG5zOnN0RXZ0PSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvc1R5cGUvUmVzb3VyY2VFdmVudCMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIDI1LjEgKDIwMjMwOTI2Lm0uMjM0MyAxMjdjZjc5KSAgKFdpbmRvd3MpIiB4bXA6Q3Jl'+
			'YXRlRGF0ZT0iMjAyMy0xMC0wMlQxNzo1MzozNi0wMzowMCIgeG1wOk1vZGlmeURhdGU9IjIwMjQtMDEtMTdUMjM6NDk6NTItMDM6MDAiIHhtcDpNZXRhZGF0YURhdGU9IjIwMjQtMDEtMTdUMjM6NDk6NTItMDM6MDAiIGRjOmZvcm1hdD0iaW1hZ2UvcG5nIiBwaG90b3Nob3A6Q29sb3JNb2RlPSIzIiB4bXBNTTpJbnN0YW5jZUlEPSJ4bXAuaWlkOmY4MTYzYTU4LTk1NmMtYTc0Yy1hMGFhLWJmMmZjYTYzYTE4ZCIgeG1wTU06RG9jdW1lbnRJRD0ieG1wLmRpZDplYzc0M2Q3Ni1hNWIwLTg1NDYtOTgyNy01NzI5ZmZmYmY0OTYiIHhtcE1NOk9yaWdpbmFsRG9jdW1lbnRJRD0ieG1wLmRpZDplYzc0M2'+
			'Q3Ni1hNWIwLTg1NDYtOTgyNy01NzI5ZmZmYmY0OTYiPiA8eG1wTU06SGlzdG9yeT4gPHJkZjpTZXE+IDxyZGY6bGkgc3RFdnQ6YWN0aW9uPSJjcmVhdGVkIiBzdEV2dDppbnN0YW5jZUlEPSJ4bXAuaWlkOmVjNzQzZDc2LWE1YjAtODU0Ni05ODI3LTU3MjlmZmZiZjQ5NiIgc3RFdnQ6d2hlbj0iMjAyMy0xMC0wMlQxNzo1MzozNi0wMzowMCIgc3RFdnQ6c29mdHdhcmVBZ2VudD0iQWRvYmUgUGhvdG9zaG9wIDI1LjEgKDIwMjMwOTI2Lm0uMjM0MyAxMjdjZjc5KSAgKFdpbmRvd3MpIi8+IDxyZGY6bGkgc3RFdnQ6YWN0aW9uPSJzYXZlZCIgc3RFdnQ6aW5zdGFuY2VJRD0ieG1wLmlpZDpmODE2M2E1'+
			'OC05NTZjLWE3NGMtYTBhYS1iZjJmY2E2M2ExOGQiIHN0RXZ0OndoZW49IjIwMjQtMDEtMTdUMjM6NDk6NTItMDM6MDAiIHN0RXZ0OnNvZnR3YXJlQWdlbnQ9IkFkb2JlIFBob3Rvc2hvcCAyNS41ICgyMDI0MDExMy5tLjI0NjQgMzMwMWVlOCkgIChXaW5kb3dzKSIgc3RFdnQ6Y2hhbmdlZD0iLyIvPiA8L3JkZjpTZXE+IDwveG1wTU06SGlzdG9yeT4gPC9yZGY6RGVzY3JpcHRpb24+IDwvcmRmOlJERj4gPC94OnhtcG1ldGE+IDw/eHBhY2tldCBlbmQ9InIiPz5sI8hIAAAHq0lEQVR4nNWbXYxdVRXHf/fOnalQrG2ZaXHEgqIGSqsxlYjhhUSIogLhQcWPFqSCYKSJqCBGHwwPIpASqNoCNVYhQkUaol'+
			'U0QTSpiPUDAgW0RPmQYlGQoYNMO59/H9a5zu3p2ufsfe6dzu0/2Zm5a++9zlrrrLPOXnuvU5NEBQwC7waWZv8PAvOBw4FeoK+lzQEaLXOnsjGttCZ9DKhlv2vABLAPGAdGs79jwAgwBPwT2AU8CmwHXkhVJC9EEZYA5wJnASdhynUT9gG/B7YCdwL/iJolqawNSrpJ0rgOHYxJ2ijpOJXoV1PxI7AKuAFz70MRe4ErMR1cFBngO8AlMyDUbGAz9vgegJABbg9NcDABvAo8DwwzHahGs74xIGTlOvDa7O8oMMl0EGyiL6M1gLmYNw4ARwA9kTIC/Ao4LU/0DHATcFEJs23AvcDDwINYRP5vgjDtoIYZYgA4HlgOnAycjhmlCD8CProfJRcUVpUElx9KWlEWWGapHSnpEklPlOhwceu8VgYLs+jp4RVJH+wCJWNar6Rr'+
			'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';
		els.setAttribute('src',hs);
		els.ggNormalSrc=hs;
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els.className='ggskin ggskin_image';
		els['ondragstart']=function() { return false; };
		player.checkLoaded.push(els);
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Image 4";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_image ";
		el.ggType='image';
		hs ='';
		hs+='height : 19px;';
		hs+='left : calc(50% - ((19px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((19px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 19px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._image_4.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._image_4.ggUpdatePosition=function (useTransition) {
		}
		me._icinsta.appendChild(me._image_4);
		me._bt_redessociais_hibrido.appendChild(me._icinsta);
		el=me._icface=document.createElement('div');
		el.ggId="IC-FACE";
		el.ggDx=-45;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='border : 2px solid #ffffff;';
		hs+='border-radius : 5px;';
		hs+='bottom : 0px;';
		hs+='cursor : pointer;';
		hs+='height : 30px;';
		hs+='left : calc(50% - ((30px + 4px) / 2) - 45px);';
		hs+='position : absolute;';
		hs+='visibility : inherit;';
		hs+='width : 30px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._icface.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._icface.logicBlock_position = function() {
			var newLogicStatePosition;
			if (
				((me.elementMouseOver['icface'] == true))
			)
			{
				newLogicStatePosition = 0;
			}
			else {
				newLogicStatePosition = -1;
			}
			if (me._icface.ggCurrentLogicStatePosition != newLogicStatePosition) {
				me._icface.ggCurrentLogicStatePosition = newLogicStatePosition;
				me._icface.style.transition='left 300ms ease 0ms, bottom 300ms ease 0ms, background-color 300ms ease 0ms';
				if (me._icface.ggCurrentLogicStatePosition == 0) {
					me._icface.style.left = 'calc(50% - (30px / 2) + (4px / 2) + -49px)';
					me._icface.style.bottom='10px';
				}
				else {
					me._icface.style.left='calc(50% - ((30px + 4px) / 2) - 45px)';
					me._icface.style.bottom='0px';
				}
			}
		}
		me._icface.logicBlock_position();
		me._icface.logicBlock_backgroundcolor = function() {
			var newLogicStateBackgroundColor;
			if (
				((me.elementMouseOver['icface'] == true))
			)
			{
				newLogicStateBackgroundColor = 0;
			}
			else {
				newLogicStateBackgroundColor = -1;
			}
			if (me._icface.ggCurrentLogicStateBackgroundColor != newLogicStateBackgroundColor) {
				me._icface.ggCurrentLogicStateBackgroundColor = newLogicStateBackgroundColor;
				me._icface.style.transition='left 300ms ease 0ms, bottom 300ms ease 0ms, background-color 300ms ease 0ms';
				if (me._icface.ggCurrentLogicStateBackgroundColor == 0) {
					me._icface.style.backgroundColor="rgba(242,101,19,1)";
				}
				else {
					me._icface.style.backgroundColor="rgba(255,255,255,0)";
				}
			}
		}
		me._icface.logicBlock_backgroundcolor();
		me._icface.onclick=function (e) {
			player.openUrl("https:\/\/www.facebook.com\/academialifepower\/","_blank");
		}
		me._icface.onmouseover=function (e) {
			me.elementMouseOver['icface']=true;
			me._icface.logicBlock_position();
			me._icface.logicBlock_backgroundcolor();
		}
		me._icface.onmouseout=function (e) {
			me.elementMouseOver['icface']=false;
			me._icface.logicBlock_position();
			me._icface.logicBlock_backgroundcolor();
		}
		me._icface.ggUpdatePosition=function (useTransition) {
		}
		el=me._image_3=document.createElement('div');
		els=me._image_3__img=document.createElement('img');
		els.className='ggskin ggskin_image_3';
		hs='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAHYAAAB2AH6XKZyAAAFJGlUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4gPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iQWRvYmUgWE1QIENvcmUgOS4xLWMwMDEgNzkuMTQ2Mjg5OSwgMjAyMy8wNi8yNS0yMDowMTo1NSAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YW'+
			'JvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczpkYz0iaHR0cDovL3B1cmwub3JnL2RjL2VsZW1lbnRzLzEuMS8iIHhtbG5zOnBob3Rvc2hvcD0iaHR0cDovL25zLmFkb2JlLmNvbS9waG90b3Nob3AvMS4wLyIgeG1sbnM6eG1wTU09Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9tbS8iIHhtbG5zOnN0RXZ0PSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvc1R5cGUvUmVzb3VyY2VFdmVudCMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIDI1LjEgKDIwMjMwOTI2Lm0uMjM0MyAxMjdjZjc5KSAgKFdpbmRvd3MpIiB4bXA6Q3Jl'+
			'YXRlRGF0ZT0iMjAyMy0xMC0wMlQxODoyMTowMC0wMzowMCIgeG1wOk1vZGlmeURhdGU9IjIwMjMtMTAtMDJUMTg6MjE6MzEtMDM6MDAiIHhtcDpNZXRhZGF0YURhdGU9IjIwMjMtMTAtMDJUMTg6MjE6MzEtMDM6MDAiIGRjOmZvcm1hdD0iaW1hZ2UvcG5nIiBwaG90b3Nob3A6Q29sb3JNb2RlPSIzIiB4bXBNTTpJbnN0YW5jZUlEPSJ4bXAuaWlkOmQ1NzM1YTI3LTY3MzEtNzg0OC1hNmJjLTQyMWRmYzI4OTdmZCIgeG1wTU06RG9jdW1lbnRJRD0ieG1wLmRpZDpkNTczNWEyNy02NzMxLTc4NDgtYTZiYy00MjFkZmMyODk3ZmQiIHhtcE1NOk9yaWdpbmFsRG9jdW1lbnRJRD0ieG1wLmRpZDpkNTczNW'+
			'EyNy02NzMxLTc4NDgtYTZiYy00MjFkZmMyODk3ZmQiPiA8eG1wTU06SGlzdG9yeT4gPHJkZjpTZXE+IDxyZGY6bGkgc3RFdnQ6YWN0aW9uPSJjcmVhdGVkIiBzdEV2dDppbnN0YW5jZUlEPSJ4bXAuaWlkOmQ1NzM1YTI3LTY3MzEtNzg0OC1hNmJjLTQyMWRmYzI4OTdmZCIgc3RFdnQ6d2hlbj0iMjAyMy0xMC0wMlQxODoyMTowMC0wMzowMCIgc3RFdnQ6c29mdHdhcmVBZ2VudD0iQWRvYmUgUGhvdG9zaG9wIDI1LjEgKDIwMjMwOTI2Lm0uMjM0MyAxMjdjZjc5KSAgKFdpbmRvd3MpIi8+IDwvcmRmOlNlcT4gPC94bXBNTTpIaXN0b3J5PiA8L3JkZjpEZXNjcmlwdGlvbj4gPC9yZGY6UkRGPiA8L3g6'+
			'eG1wbWV0YT4gPD94cGFja2V0IGVuZD0iciI/PibZYdQAAATPSURBVHic5Zvba1xVFIe/mca2MalNLOItipaQjMVQxIeCqCU++OKrF5BWqi0URBDfUkFRBFOvUH0RrGhCHkyr/Q+kKiJSX9RoSaT1QbxLSHpLRs3482HP9TjnMvvsfWY6/WAgc/bstddaOXvt29o5SWRMH3A10F/+G+ACcB74vfx3ZvR4lj8I7ATGgVuBUeD6mDo/AwvAHHAc+ARY9qVgzsMbMAg8BOwGdgDrUsorAV8AM8AssJRSXiOSXH22SZqWVJQ/ipKmJN3iSm8XQkYkfSip5NHwICVJRyUNp9U/TeVeSc9JWvVsbBR/SzokqU+WdtjGgO3AEWDEaX+0Zx4Td75ptWLeorH9mKDUKcYDFDA67Wu1YisOyAEvAW8BG1ttKAN6gbeBQ7RgV9IucB'+
			'nwDmZouxiYBvYCa3E/TOKAXFngrvR6xbII/ImZDeaAAWADsIXW37ppYA8QbWCCSPma50h+QtIeSUMxevRbyH4lRmasA/ZbGpWEM5Luj1Mw8LFhX5TMqC6wHRNZfQS8ReBOzPDVCjZj9ipmSj7XrDDMAb3AV/gZ6v4F7gU+sqhru3CZB24DisGCsOHiafyN88ewMz4NBWCiWUGzN2AEM6Pa4EmZHcAJy7pplq5FYAw4Vf+w2X7AJP6M/wP4MsHv1gNDjtveCLwIPNjwNBAVt8nvqu5YVESWlJf0uqQVT+2XJBXq2wzGgAns1gdJ+TWmfDfwFCYI+yAPHAg+qHAlwdfDPYsx5Xd5bh+MjYOVL/lAga++X+GfmPKrPLcPJhY8UPlS74BOWOik3T9MSnVdU3HAAGZ4ulS4A2Nz1QHjZOf9TmAd5XhTccDO9unSNsahNhEa'+
			'cyw8bDT5LqbeQWAqpGwMeMZao+byqg4oOBQMcNSy3mcRZZdbygxjFEwX6AeudSzcBzc5ljcE9OUxY2/OsXAfbHUsLwdsqbwBFwM3e5C5KQ9s8iDYBz4ccIXPhY9L1gPX+RDcA5zzIDesvy4Rfbx9Dc2j/Y34WaWe68FkZrjmdMjzZ4EXIuodBu5zr04oZ/OYg4jM82Q6AAGLecwbELdR0Y38BFyo9KuFdmrSJhagFlhaPlfvAuag5oCP26dH2zgOjQ4otU2V7FkDPoWaA5Yx54CXCp8DZ6BxcjHTHl3aQtXWegfMAn9lr0vmFKnbr6h3wBLGCd3OLHWpt8H59STm+LpbKWFsrBJ0wDzm+Lpb+YDApK/ZCusATRIJuoBVTN5DA80ccAp42bs62TMJ/BB8GLbGnqT1/J1O5iQh/9QwBxQxB4grvjTKkCLwMCFDfNQuy7'+
			'fAkz40ypjHga/DCuO2mQ4DrzpVJ1sOAu9G/SBpquwUbo7PfyF682UY2OygHTA6P0rMblfSZOkeTLL0I+n1yoQpTOp8bLJ00p3WNUzi8fP2OmXGG8BjJDAe7G6N7QXexF8iky0rwBPE9PkgtldmxjBXZlyfKttyEnMkH3f8/j9sDxvmMMnUE7R32ryK6Za3Y2E84OTa3LCkI8r+2tz7kram1d+FAyqfgsylRp/X6FYlvSdp1JXePq7ODmD64y5MNlba5Ks1zB7eDGYnZzmlvAZ8OKCezcDdwD3ULk/fEFPnR+B7Gi9Pn/WloG8HNKMXcwrcTy0543z58xsmsGXGf+Ku16XA+WGPAAAAAElFTkSuQmCC';
		els.setAttribute('src',hs);
		els.ggNormalSrc=hs;
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els.className='ggskin ggskin_image';
		els['ondragstart']=function() { return false; };
		player.checkLoaded.push(els);
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Image 3";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_image ";
		el.ggType='image';
		hs ='';
		hs+='height : 22px;';
		hs+='left : calc(50% - ((22px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((22px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 22px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._image_3.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._image_3.ggUpdatePosition=function (useTransition) {
		}
		me._icface.appendChild(me._image_3);
		me._bt_redessociais_hibrido.appendChild(me._icface);
		me.divSkin.appendChild(me._bt_redessociais_hibrido);
		el=me._localizacaodesk=document.createElement('div');
		el.ggId="LOCALIZACAO-DESK";
		el.ggParameter={ rx:0,ry:0,a:0,sx:0.01,sy:0.01,def:'' };
		el.ggVisible=false;
		el.className="ggskin ggskin_container ";
		el.ggType='container';
		hs ='';
		hs+='height : 420px;';
		hs+='left : 255px;';
		hs+='opacity : 0;';
		hs+='position : absolute;';
		hs+='top : 140px;';
		hs+='visibility : hidden;';
		hs+='width : 460px;';
		hs+='pointer-events:none;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='0% 0%';
		el.style.transform=parameterToTransform(el.ggParameter);
		me._localizacaodesk.ggIsActive=function() {
			return false;
		}
		el.ggElementNodeId=function() {
			return player.getCurrentNode();
		}
		me._localizacaodesk.logicBlock_scaling = function() {
			var newLogicStateScaling;
			if (
				((player.getVariableValue('vis_localizacao') == true))
			)
			{
				newLogicStateScaling = 0;
			}
			else {
				newLogicStateScaling = -1;
			}
			if (me._localizacaodesk.ggCurrentLogicStateScaling != newLogicStateScaling) {
				me._localizacaodesk.ggCurrentLogicStateScaling = newLogicStateScaling;
				me._localizacaodesk.style.transition='transform 500ms ease 0ms, opacity 500ms ease 0ms';
				if (me._localizacaodesk.ggCurrentLogicStateScaling == 0) {
					me._localizacaodesk.ggParameter.sx = 1;
					me._localizacaodesk.ggParameter.sy = 1;
					me._localizacaodesk.style.transform=parameterToTransform(me._localizacaodesk.ggParameter);
					setTimeout(function() {skin.updateSize(me._localizacaodesk);}, 550);
				}
				else {
					me._localizacaodesk.ggParameter.sx = 0.01;
					me._localizacaodesk.ggParameter.sy = 0.01;
					me._localizacaodesk.style.transform=parameterToTransform(me._localizacaodesk.ggParameter);
					setTimeout(function() {skin.updateSize(me._localizacaodesk);}, 550);
				}
			}
		}
		me._localizacaodesk.logicBlock_scaling();
		me._localizacaodesk.logicBlock_visible = function() {
			var newLogicStateVisible;
			if (
				((player.getViewerSize().width > 600))
			)
			{
				newLogicStateVisible = 0;
			}
			else {
				newLogicStateVisible = -1;
			}
			if (me._localizacaodesk.ggCurrentLogicStateVisible != newLogicStateVisible) {
				me._localizacaodesk.ggCurrentLogicStateVisible = newLogicStateVisible;
				me._localizacaodesk.style.transition='transform 500ms ease 0ms, opacity 500ms ease 0ms';
				if (me._localizacaodesk.ggCurrentLogicStateVisible == 0) {
					me._localizacaodesk.style.visibility=(Number(me._localizacaodesk.style.opacity)>0||!me._localizacaodesk.style.opacity)?'inherit':'hidden';
					me._localizacaodesk.ggVisible=true;
				}
				else {
					me._localizacaodesk.style.visibility="hidden";
					me._localizacaodesk.ggVisible=false;
				}
			}
		}
		me._localizacaodesk.logicBlock_visible();
		me._localizacaodesk.logicBlock_alpha = function() {
			var newLogicStateAlpha;
			if (
				((player.getVariableValue('vis_localizacao') == true))
			)
			{
				newLogicStateAlpha = 0;
			}
			else {
				newLogicStateAlpha = -1;
			}
			if (me._localizacaodesk.ggCurrentLogicStateAlpha != newLogicStateAlpha) {
				me._localizacaodesk.ggCurrentLogicStateAlpha = newLogicStateAlpha;
				me._localizacaodesk.style.transition='transform 500ms ease 0ms, opacity 500ms ease 0ms';
				if (me._localizacaodesk.ggCurrentLogicStateAlpha == 0) {
					me._localizacaodesk.style.visibility=me._localizacaodesk.ggVisible?'inherit':'hidden';
					me._localizacaodesk.style.opacity=1;
				}
				else {
					setTimeout(function() { if (me._localizacaodesk.style.opacity == 0.0) { me._localizacaodesk.style.visibility="hidden"; } }, 505);
					me._localizacaodesk.style.opacity=0;
				}
			}
		}
		me._localizacaodesk.logicBlock_alpha();
		me._localizacaodesk.ggUpdatePosition=function (useTransition) {
		}
		el=me._backlocalizacao=document.createElement('div');
		el.ggId="BACK-LOCALIZACAO";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #f26513;';
		hs+='border : 0px solid #000000;';
		hs+='cursor : default;';
		hs+='height : 100%;';
		hs+='left : calc(50% - ((100% + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((100% + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 100%;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._backlocalizacao.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._backlocalizacao.ggUpdatePosition=function (useTransition) {
		}
		el=me._image_6=document.createElement('div');
		els=me._image_6__img=document.createElement('img');
		els.className='ggskin ggskin_image_6';
		hs='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAsTAAALEwEAmpwYAAAHAmlUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4gPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iQWRvYmUgWE1QIENvcmUgOS4xLWMwMDIgNzkuZjM1NGVmYywgMjAyMy8xMS8wOS0xMjo0MDoyNyAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YW'+
			'JvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczpkYz0iaHR0cDovL3B1cmwub3JnL2RjL2VsZW1lbnRzLzEuMS8iIHhtbG5zOnBob3Rvc2hvcD0iaHR0cDovL25zLmFkb2JlLmNvbS9waG90b3Nob3AvMS4wLyIgeG1sbnM6eG1wTU09Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9tbS8iIHhtbG5zOnN0RXZ0PSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvc1R5cGUvUmVzb3VyY2VFdmVudCMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIDI0LjYgKDIwMjMwNTI0Lm0uMjE4NSAwZTcxMzlkKSAgKFdpbmRvd3MpIiB4bXA6Q3Jl'+
			'YXRlRGF0ZT0iMjAyMy0wNy0xMFQxNDo1MToxNi0wMzowMCIgeG1wOk1vZGlmeURhdGU9IjIwMjQtMDEtMThUMDg6NTk6MzktMDM6MDAiIHhtcDpNZXRhZGF0YURhdGU9IjIwMjQtMDEtMThUMDg6NTk6MzktMDM6MDAiIGRjOmZvcm1hdD0iaW1hZ2UvcG5nIiBwaG90b3Nob3A6Q29sb3JNb2RlPSIzIiB4bXBNTTpJbnN0YW5jZUlEPSJ4bXAuaWlkOjgyOGJhOTNlLTE4YTQtYmE0ZC1hOTBiLWM3MTJkOWIxNzJiYSIgeG1wTU06RG9jdW1lbnRJRD0iYWRvYmU6ZG9jaWQ6cGhvdG9zaG9wOjM5N2FhNTM1LTVjMGItNDU0OS1hMDhkLWNmMjNmNTE2YjkxMSIgeG1wTU06T3JpZ2luYWxEb2N1bWVudElEPS'+
			'J4bXAuZGlkOmFjN2ZiMjM0LTNiNzMtZGI0Mi05ZmVkLTcxNDE4YThjMTQ5YiI+IDx4bXBNTTpIaXN0b3J5PiA8cmRmOlNlcT4gPHJkZjpsaSBzdEV2dDphY3Rpb249ImNyZWF0ZWQiIHN0RXZ0Omluc3RhbmNlSUQ9InhtcC5paWQ6YWM3ZmIyMzQtM2I3My1kYjQyLTlmZWQtNzE0MThhOGMxNDliIiBzdEV2dDp3aGVuPSIyMDIzLTA3LTEwVDE0OjUxOjE2LTAzOjAwIiBzdEV2dDpzb2Z0d2FyZUFnZW50PSJBZG9iZSBQaG90b3Nob3AgMjQuNiAoMjAyMzA1MjQubS4yMTg1IDBlNzEzOWQpICAoV2luZG93cykiLz4gPHJkZjpsaSBzdEV2dDphY3Rpb249InNhdmVkIiBzdEV2dDppbnN0YW5jZUlEPSJ4'+
			'bXAuaWlkOjg5NTNiZjhmLThjNTEtY2Q0MC05NDNhLTA4YTgxZjM2MDAxOCIgc3RFdnQ6d2hlbj0iMjAyMy0wNy0zMVQxNjowMzoxMC0wMzowMCIgc3RFdnQ6c29mdHdhcmVBZ2VudD0iQWRvYmUgUGhvdG9zaG9wIDI0LjYgKDIwMjMwNTI0Lm0uMjE4NSAwZTcxMzlkKSAgKFdpbmRvd3MpIiBzdEV2dDpjaGFuZ2VkPSIvIi8+IDxyZGY6bGkgc3RFdnQ6YWN0aW9uPSJzYXZlZCIgc3RFdnQ6aW5zdGFuY2VJRD0ieG1wLmlpZDo4MjhiYTkzZS0xOGE0LWJhNGQtYTkwYi1jNzEyZDliMTcyYmEiIHN0RXZ0OndoZW49IjIwMjQtMDEtMThUMDg6NTk6MzktMDM6MDAiIHN0RXZ0OnNvZnR3YXJlQWdlbnQ9Ik'+
			'Fkb2JlIFBob3Rvc2hvcCAyNS41ICgyMDI0MDExMy5tLjI0NjQgMzMwMWVlOCkgIChXaW5kb3dzKSIgc3RFdnQ6Y2hhbmdlZD0iLyIvPiA8L3JkZjpTZXE+IDwveG1wTU06SGlzdG9yeT4gPC9yZGY6RGVzY3JpcHRpb24+IDwvcmRmOlJERj4gPC94OnhtcG1ldGE+IDw/eHBhY2tldCBlbmQ9InIiPz7v2X57AAAEcklEQVR4nO2bz2tdRRTHP9EXQbAg1B/oQgXFYn2xRhHErVa6sSAiCIIbQdGF4l+gu3bXhf4DLqRQqqhQ0wRXTbHW1hiTuFDQaq0keRENmIXio18Xk2tuX969c869c3MDyReG8GDOmXPOnB9zz0xGJLGTcV3bArSNXQO0LUDb2DVA2wK0jR1vgI5z/lPAXcAScBq4mlyi6ngSuBtYBj4H/rEQ'+
			'eQzwOvA8GwbYBxzzydgYXgZeZMMAY8BRE6Uky/hQw3FR0qiRR1PjVIFs5yz0sQmjkl4pWCDDgqROS8pPRWQ7ImlvHQMckjQbWUSSvmpB+Y8Mcq1Ieq2MT6wK7APuNETSY8AcMGqKu/qYAJ41zLsFuK9sQswAlwgJz4IxYIbmjTAFHDLO/QO4XDoj4majkt4yuFoe8w26/WmnLO9KurWMp3VhSx7I46zSV4fjThmWJO2J8bUu3lHYWQ/mlc4IsWw/iGVJt1t4W4/CfeBh4LxxPkAX+AYYcdAMwxRw0DH/V+AhwoEojgq74fWE6Ro773X7nqSbPWtUEaojac4p2Jz84TDhXMPs9vlRdWc6kmacAnpywqST96IqKK8aBsjGF05BFww8vaXuZzndPj/qGuB6+cPhgoo9wXK8zWNZ0m11dBiRarfFO4Rs33XQLADjhOqSwZ'+
			'vtVwinT1u2L0CKjlCfoMwZB00XmM399ir/IwmUB5J4QB7z+DzhONAD3nTQrAD3An85aAqR2gAdwgfRWEqmOfTwHHIMSN0U7QOPEHJCaiwCB0ioPKT3gDy+JhgjBRaB/cBqIn7/o8m2+OOEnFAXPUKSXU3AaxOa9ACoViLzSFLqytD0xUifoMD7FWinCC34xpSHrbsZ+rMCzRrwd2pBBtF0CID/kJPHAiGR/ptOnGvRtAdMUl15CLljBrghjTib0aQBPgGeTsCnC3yZgM9QNGWAU8DhhPzGCdUkecu9iRxQJ+ZjGPYVWQupPcCr/DTwsWP+4FdkfdRpJgyMD5zNjF6O1ttoPaNEF7KpQsC784NfdVVOjN8RwqFWiUwRAl7lr7D5kzZrqlxw8HmQUCK9r1yuRU0XOuF03WXFG5jeHqPpIUTRqKN80cuMIlj79lXuHWZV'+
			'8RquqvKN3dVpwwjfOteodBdZJQd4Y/4n4AF8X3V9Qvdn2kGT3UX64LTYSeeu9BR5o2MY3hJ5Xo4SuZ3cPmVOMIeDNQQm8PftUzUws0brWQdNl9CTjOtnsNJLFXb+pgQ7nyIc3o7JErPQQeANh+WzE96ag8aDcXyN1leBF8omxAywn9CXsyD5pcUQZOEwZ5x/B3B/2YSYAS4DvxsW+g1/qauKrERajs2rBNkKETPAJPGObg94lPAmbyvxBKE/UIYTwMnSGcbkc64gyVxRmlJXp0QWvVS5JOnGGA/PYkck/SBpbZ35sViG3cLxjqTv12X7RdJ7FuUlXz9gL/AMcA/hru7T9b/bAXuA5wiyLQGfEXsiu46tuBfY1tjx/zO0a4C2BWgbuwZoW4C2seMN8B858FZlyY5rUgAAAABJRU5ErkJggg==';
		els.setAttribute('src',hs);
		els.ggNormalSrc=hs;
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els.className='ggskin ggskin_image';
		els['ondragstart']=function() { return false; };
		player.checkLoaded.push(els);
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Image 6";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_image ";
		el.ggType='image';
		hs ='';
		hs+='cursor : pointer;';
		hs+='height : 20px;';
		hs+='position : absolute;';
		hs+='right : 10px;';
		hs+='top : 10px;';
		hs+='visibility : inherit;';
		hs+='width : 20px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._image_6.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._image_6.onclick=function (e) {
			player.setVariableValue('vis_localizacao', false);
		}
		me._image_6.ggUpdatePosition=function (useTransition) {
		}
		me._backlocalizacao.appendChild(me._image_6);
		el=me._text_1=document.createElement('div');
		els=me._text_1__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="Text 1";
		el.ggDx=0;
		el.ggDy=10;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='background : #ffffff;';
		hs+='border : 1px solid #000000;';
		hs+='color : #000000;';
		hs+='cursor : default;';
		hs+='height : 360px;';
		hs+='left : calc(50% - ((420px + 2px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((360px + 2px) / 2) + 10px);';
		hs+='visibility : inherit;';
		hs+='width : 420px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='cursor: default;';
		hs+='width: 100%;';
		hs+='height: 100%;';
		hs+='text-align: center;';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		hs+='overflow-y: auto;';
		els.setAttribute('style',hs);
		me._text_1.ggUpdateText=function() {
			var params = [];
			var hs = player._("<iframe src=\"https:\/\/www.google.com\/maps\/embed?pb=!1m14!1m8!1m3!1d15940.031059289026!2d-60.7451083!3d2.813859!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8d9305ed45668e35%3A0x2b11a6c1a0ab3258!2sAcademia%20Life%20Power%20-%20Pintol%C3%A2ndia!5e0!3m2!1spt-BR!2sbr!4v1711942476782!5m2!1spt-BR!2sbr\" style=\"border:0px #ffffff none;\" name=\"myiFrame\" scrolling=\"no\" frameborder=\"0\" marginheight=\"0px\" marginwidth=\"0px\" height=\"100%\" width=\"100%\" allowfullscreen><\/iframe>", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._text_1.ggUpdateText();
		el.appendChild(els);
		me._text_1.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._text_1.ggUpdatePosition=function (useTransition) {
		}
		me._backlocalizacao.appendChild(me._text_1);
		me._localizacaodesk.appendChild(me._backlocalizacao);
		me.divSkin.appendChild(me._localizacaodesk);
		el=me._timer_1=document.createElement('div');
		el.ggTimestamp=skin.ggCurrentTime;
		el.ggLastIsActive=true;
		el.ggTimeout=3000;
		el.ggId="Timer 1";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_timer ";
		el.ggType='timer';
		hs ='';
		hs+='height : 20px;';
		hs+='left : 1101px;';
		hs+='position : absolute;';
		hs+='top : 299px;';
		hs+='visibility : inherit;';
		hs+='width : 100px;';
		hs+='pointer-events:none;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._timer_1.ggIsActive=function() {
			return (me._timer_1.ggTimestamp + me._timer_1.ggTimeout) >= skin.ggCurrentTime;
		}
		el.ggElementNodeId=function() {
			return player.getCurrentNode();
		}
		me._timer_1.logicBlock_visible = function() {
			var newLogicStateVisible;
			if (
				((me._timer_1.ggIsActive() == false))
			)
			{
				newLogicStateVisible = 0;
			}
			else {
				newLogicStateVisible = -1;
			}
			if (me._timer_1.ggCurrentLogicStateVisible != newLogicStateVisible) {
				me._timer_1.ggCurrentLogicStateVisible = newLogicStateVisible;
				me._timer_1.style.transition='';
				if (me._timer_1.ggCurrentLogicStateVisible == 0) {
					me._timer_1.style.visibility="hidden";
					me._timer_1.ggVisible=false;
				}
				else {
					me._timer_1.style.visibility=(Number(me._timer_1.style.opacity)>0||!me._timer_1.style.opacity)?'inherit':'hidden';
					me._timer_1.ggVisible=true;
				}
			}
		}
		me._timer_1.logicBlock_visible();
		me._timer_1.ggActivate=function () {
			player.setVariableValue('var_hotspot', player.getVariableValue('var_hotspot') + Number("1.00"));
			if (
				(
					((player.getVariableValue('var_hotspot') == Number("4")))
				)
			) {
				player.setVariableValue('var_hotspot', player.getVariableValue('var_hotspot') / Number("4.00"));
			}
		}
		me._timer_1.ggCurrentLogicStateVisible = -1;
		me._timer_1.ggUpdateConditionTimer=function () {
			me._timer_1.logicBlock_visible();
		}
		me._timer_1.ggUpdatePosition=function (useTransition) {
		}
		me.divSkin.appendChild(me._timer_1);
		el=me._menu_mobile=document.createElement('div');
		el.ggId="MENU_MOBILE";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=false;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #000000;';
		hs+='border : 0px solid #000000;';
		hs+='cursor : default;';
		hs+='height : 100%;';
		hs+='left : -50%;';
		hs+='opacity : 0;';
		hs+='position : absolute;';
		hs+='top : 0px;';
		hs+='visibility : hidden;';
		hs+='width : 50%;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._menu_mobile.ggIsActive=function() {
			return false;
		}
		el.ggElementNodeId=function() {
			return player.getCurrentNode();
		}
		me._menu_mobile.logicBlock_position = function() {
			var newLogicStatePosition;
			if (
				((player.getVariableValue('vis_menumobile') == true))
			)
			{
				newLogicStatePosition = 0;
			}
			else {
				newLogicStatePosition = -1;
			}
			if (me._menu_mobile.ggCurrentLogicStatePosition != newLogicStatePosition) {
				me._menu_mobile.ggCurrentLogicStatePosition = newLogicStatePosition;
				me._menu_mobile.style.transition='left 500ms ease 0ms, top 500ms ease 0ms, opacity 500ms ease 0ms';
				if (me._menu_mobile.ggCurrentLogicStatePosition == 0) {
					me._menu_mobile.style.left='0%';
					me._menu_mobile.style.top='0px';
				}
				else {
					me._menu_mobile.style.left='-50%';
					me._menu_mobile.style.top='0px';
				}
			}
		}
		me._menu_mobile.logicBlock_position();
		me._menu_mobile.logicBlock_visible = function() {
			var newLogicStateVisible;
			if (
				((player.getViewerSize().width < 600))
			)
			{
				newLogicStateVisible = 0;
			}
			else {
				newLogicStateVisible = -1;
			}
			if (me._menu_mobile.ggCurrentLogicStateVisible != newLogicStateVisible) {
				me._menu_mobile.ggCurrentLogicStateVisible = newLogicStateVisible;
				me._menu_mobile.style.transition='left 500ms ease 0ms, top 500ms ease 0ms, opacity 500ms ease 0ms';
				if (me._menu_mobile.ggCurrentLogicStateVisible == 0) {
					me._menu_mobile.style.visibility=(Number(me._menu_mobile.style.opacity)>0||!me._menu_mobile.style.opacity)?'inherit':'hidden';
					me._menu_mobile.ggVisible=true;
				}
				else {
					me._menu_mobile.style.visibility="hidden";
					me._menu_mobile.ggVisible=false;
				}
			}
		}
		me._menu_mobile.logicBlock_visible();
		me._menu_mobile.logicBlock_alpha = function() {
			var newLogicStateAlpha;
			if (
				((player.getVariableValue('vis_menumobile') == true))
			)
			{
				newLogicStateAlpha = 0;
			}
			else {
				newLogicStateAlpha = -1;
			}
			if (me._menu_mobile.ggCurrentLogicStateAlpha != newLogicStateAlpha) {
				me._menu_mobile.ggCurrentLogicStateAlpha = newLogicStateAlpha;
				me._menu_mobile.style.transition='left 500ms ease 0ms, top 500ms ease 0ms, opacity 500ms ease 0ms';
				if (me._menu_mobile.ggCurrentLogicStateAlpha == 0) {
					me._menu_mobile.style.visibility=me._menu_mobile.ggVisible?'inherit':'hidden';
					me._menu_mobile.style.opacity=1;
				}
				else {
					setTimeout(function() { if (me._menu_mobile.style.opacity == 0.0) { me._menu_mobile.style.visibility="hidden"; } }, 505);
					me._menu_mobile.style.opacity=0;
				}
			}
		}
		me._menu_mobile.logicBlock_alpha();
		me._menu_mobile.ggUpdatePosition=function (useTransition) {
		}
		el=me._menu_botoes_1=document.createElement('div');
		el.ggId="MENU_BOTOES_1";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #0d0d0d;';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 0px 0px 10px 10px;';
		hs+='cursor : default;';
		hs+='height : 369px;';
		hs+='left : 0px;';
		hs+='position : absolute;';
		hs+='top : 173px;';
		hs+='visibility : inherit;';
		hs+='width : 100%;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._menu_botoes_1.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._menu_botoes_1.ggUpdatePosition=function (useTransition) {
		}
		el=me._scrollarea_1_1=document.createElement('div');
		els=me._scrollarea_1_1__content=document.createElement('div');
		els.className='ggskin ggskin_subelement ggskin_scrollarea';
		el.ggContent=els;
		el.appendChild(els);
		el.ggHorScrollVisible = false;
		el.ggVertScrollVisible = false;
		el.ggContentLeftOffset = 0;
		el.ggContentTopOffset = 0;
		el.ggContentWidth = 0;
		el.ggContentHeight = 0;
		el.ggDragInertiaX = 0;
		el.ggDragInertiaY = 0;
		el.ggVPercentVisible = 1.0;
		el.ggHPercentVisible = 1.0;
		el.ggIsDragging = false;
		hs ='';
		hs+='height : 35.5px;';
		hs+='left : 0px;';
		hs+='overflow-x : visible;';
		hs+='overflow-y : hidden;';
		hs+='position : absolute;';
		hs+='top : 0px;';
		hs+='width : 174.6px;';
		hs+="";
		els.setAttribute('style',hs);
		me._scrollarea_1_1.ggScrollByX = function(diffX) {
			if(!me._scrollarea_1_1.ggHorScrollVisible || diffX == 0 || me._scrollarea_1_1.ggHPercentVisible >= 1.0) return;
			me._scrollarea_1_1.ggScrollPosX = (me._scrollarea_1_1__horScrollFg.offsetLeft + diffX);
			me._scrollarea_1_1.ggScrollPosX = Math.max(me._scrollarea_1_1.ggScrollPosX, 0);
			me._scrollarea_1_1.ggScrollPosX = Math.min(me._scrollarea_1_1.ggScrollPosX, me._scrollarea_1_1__horScrollBg.offsetWidth - me._scrollarea_1_1__horScrollFg.offsetWidth);
			me._scrollarea_1_1__horScrollFg.style.left = me._scrollarea_1_1.ggScrollPosX + 'px';
			let percentScrolled = me._scrollarea_1_1.ggScrollPosX / (me._scrollarea_1_1__horScrollBg.offsetWidth - me._scrollarea_1_1__horScrollFg.offsetWidth);
			me._scrollarea_1_1__content.style.left = -(Math.round((me._scrollarea_1_1.ggContentWidth * (1.0 - me._scrollarea_1_1.ggHPercentVisible)) * percentScrolled)) + me._scrollarea_1_1.ggContentLeftOffset + 'px';
			me._scrollarea_1_1.ggScrollPosXPercent = (me._scrollarea_1_1__horScrollFg.offsetLeft / me._scrollarea_1_1__horScrollBg.offsetWidth);
		}
		me._scrollarea_1_1.ggScrollByXSmooth = function(diffX) {
			if(!me._scrollarea_1_1.ggHorScrollVisible || diffX == 0 || me._scrollarea_1_1.ggHPercentVisible >= 1.0) return;
			var scrollPerInterval = diffX / 25;
			var scrollCurrX = 0;
			var id = setInterval(function() {
				scrollCurrX += scrollPerInterval;
				me._scrollarea_1_1.ggScrollPosX += scrollPerInterval;
				if (diffX > 0 && (scrollCurrX >= diffX || me._scrollarea_1_1.ggScrollPosX >= me._scrollarea_1_1__horScrollBg.offsetWidth - me._scrollarea_1_1__horScrollFg.offsetWidth)) {
					me._scrollarea_1_1.ggScrollPosX = Math.min(me._scrollarea_1_1.ggScrollPosX, me._scrollarea_1_1__horScrollBg.offsetWidth - me._scrollarea_1_1__horScrollFg.offsetWidth);
					clearInterval(id);
				}
				if (diffX < 0 && (scrollCurrX <= diffX || me._scrollarea_1_1.ggScrollPosX <= 0)) {
					me._scrollarea_1_1.ggScrollPosX = Math.max(me._scrollarea_1_1.ggScrollPosX, 0);
					clearInterval(id);
				}
			me._scrollarea_1_1__horScrollFg.style.left = me._scrollarea_1_1.ggScrollPosX + 'px';
			let percentScrolled = me._scrollarea_1_1.ggScrollPosX / (me._scrollarea_1_1__horScrollBg.offsetWidth - me._scrollarea_1_1__horScrollFg.offsetWidth);
			me._scrollarea_1_1__content.style.left = -(Math.round((me._scrollarea_1_1.ggContentWidth * (1.0 - me._scrollarea_1_1.ggHPercentVisible)) * percentScrolled)) + me._scrollarea_1_1.ggContentLeftOffset + 'px';
			me._scrollarea_1_1.ggScrollPosXPercent = (me._scrollarea_1_1__horScrollFg.offsetLeft / me._scrollarea_1_1__horScrollBg.offsetWidth);
			}, 10);
		}
		me._scrollarea_1_1.ggScrollByY = function(diffY) {
			if(!me._scrollarea_1_1.ggVertScrollVisible || diffY == 0 || me._scrollarea_1_1.ggVPercentVisible >= 1.0) return;
			me._scrollarea_1_1.ggScrollPosY = (me._scrollarea_1_1__vertScrollFg.offsetTop + diffY);
			me._scrollarea_1_1.ggScrollPosY = Math.max(me._scrollarea_1_1.ggScrollPosY, 0);
			me._scrollarea_1_1.ggScrollPosY = Math.min(me._scrollarea_1_1.ggScrollPosY, me._scrollarea_1_1__vertScrollBg.offsetHeight - me._scrollarea_1_1__vertScrollFg.offsetHeight);
			me._scrollarea_1_1__vertScrollFg.style.top = me._scrollarea_1_1.ggScrollPosY + 'px';
			let percentScrolled = me._scrollarea_1_1.ggScrollPosY / (me._scrollarea_1_1__vertScrollBg.offsetHeight - me._scrollarea_1_1__vertScrollFg.offsetHeight);
			me._scrollarea_1_1__content.style.top = -(Math.round((me._scrollarea_1_1.ggContentHeight * (1.0 - me._scrollarea_1_1.ggVPercentVisible)) * percentScrolled)) + me._scrollarea_1_1.ggContentTopOffset + 'px';
			me._scrollarea_1_1.ggScrollPosYPercent = (me._scrollarea_1_1__vertScrollFg.offsetTop / me._scrollarea_1_1__vertScrollBg.offsetHeight);
		}
		me._scrollarea_1_1.ggScrollByYSmooth = function(diffY) {
			if(!me._scrollarea_1_1.ggVertScrollVisible || diffY == 0 || me._scrollarea_1_1.ggVPercentVisible >= 1.0) return;
			var scrollPerInterval = diffY / 25;
			var scrollCurrY = 0;
			var id = setInterval(function() {
				scrollCurrY += scrollPerInterval;
				me._scrollarea_1_1.ggScrollPosY += scrollPerInterval;
				if (diffY > 0 && (scrollCurrY >= diffY || me._scrollarea_1_1.ggScrollPosY >= me._scrollarea_1_1__vertScrollBg.offsetHeight - me._scrollarea_1_1__vertScrollFg.offsetHeight)) {
					me._scrollarea_1_1.ggScrollPosY = Math.min(me._scrollarea_1_1.ggScrollPosY, me._scrollarea_1_1__vertScrollBg.offsetHeight - me._scrollarea_1_1__vertScrollFg.offsetHeight);
					clearInterval(id);
				}
				if (diffY < 0 && (scrollCurrY <= diffY || me._scrollarea_1_1.ggScrollPosY <= 0)) {
					me._scrollarea_1_1.ggScrollPosY = Math.max(me._scrollarea_1_1.ggScrollPosY, 0);
					clearInterval(id);
				}
			me._scrollarea_1_1__vertScrollFg.style.top = me._scrollarea_1_1.ggScrollPosY + 'px';
			let percentScrolled = me._scrollarea_1_1.ggScrollPosY / (me._scrollarea_1_1__vertScrollBg.offsetHeight - me._scrollarea_1_1__vertScrollFg.offsetHeight);
			me._scrollarea_1_1__content.style.top = -(Math.round((me._scrollarea_1_1.ggContentHeight * (1.0 - me._scrollarea_1_1.ggVPercentVisible)) * percentScrolled)) + me._scrollarea_1_1.ggContentTopOffset + 'px';
			me._scrollarea_1_1.ggScrollPosYPercent = (me._scrollarea_1_1__vertScrollFg.offsetTop / me._scrollarea_1_1__vertScrollBg.offsetHeight);
			}, 10);
		}
		me._scrollarea_1_1.ggScrollIntoView = function(posX, posY, width, height) {
			if (me._scrollarea_1_1.ggHorScrollVisible) {
				if (posX < 0) {
					var diffX = Math.floor(posX * me._scrollarea_1_1.ggHPercentVisible);
					me._scrollarea_1_1.ggScrollByXSmooth(diffX);
				} else if (posX + width > me._scrollarea_1_1.clientWidth - (me._scrollarea_1_1.ggVertScrollVisible ? 0 : 0)) {
					var diffX = Math.ceil(((posX + width) - (me._scrollarea_1_1.clientWidth - (me._scrollarea_1_1.ggVertScrollVisible ? 0 : 0))) * me._scrollarea_1_1.ggHPercentVisible);
					me._scrollarea_1_1.ggScrollByXSmooth(diffX);
				}
			}
			if (me._scrollarea_1_1.ggVertScrollVisible) {
				if (posY < 0) {
					var diffY = Math.floor(posY * me._scrollarea_1_1.ggVPercentVisible);
					me._scrollarea_1_1.ggScrollByYSmooth(diffY);
				} else if (posY + height > me._scrollarea_1_1.clientHeight - (me._scrollarea_1_1.ggHorScrollVisible ? 0 : 0)) {
					var diffY = Math.ceil(((posY + height) - (me._scrollarea_1_1.clientHeight - (me._scrollarea_1_1.ggHorScrollVisible ? 0 : 0))) * me._scrollarea_1_1.ggVPercentVisible);
					me._scrollarea_1_1.ggScrollByYSmooth(diffY);
				}
			}
		}
		me._scrollarea_1_1__content.mousetouchend = e => {
			let inertiaInterval = setInterval(function() {
				me._scrollarea_1_1.ggDragInertiaX *= 0.65;
				me._scrollarea_1_1.ggDragInertiaY *= 0.65;
				me._scrollarea_1_1.ggScrollByX(me._scrollarea_1_1.ggDragInertiaX);
				me._scrollarea_1_1.ggScrollByY(me._scrollarea_1_1.ggDragInertiaY);
				if (Math.abs(me._scrollarea_1_1.ggDragInertiaX) < 1.0 && Math.abs(me._scrollarea_1_1.ggDragInertiaY) < 1.0) {
					clearInterval(inertiaInterval);
				}
				}, 50);
			me._scrollarea_1_1__content.onmouseup = null;
			me._scrollarea_1_1__content.onmousemove = null;
			me._scrollarea_1_1__content.ontouchend = null;
			me._scrollarea_1_1__content.ontouchmove = null;
			me._scrollarea_1_1__content.onpointerup = null;
			me._scrollarea_1_1__content.onpointermove = null;
			setTimeout(function() { me._scrollarea_1_1.ggIsDragging = false; }, 100);
		}
		me._scrollarea_1_1__content.mousetouchmove = e => {
			e = e || window.event;
			e.preventDefault();
			var t = e.touches;
			var eventX = t ? t[0].clientX : e.clientX;
			var eventY = t ? t[0].clientY : e.clientY;
			if (Math.abs(eventX - me._scrollarea_1_1.ggDragStartX) > 10 || Math.abs(eventY - me._scrollarea_1_1.ggDragStartY) > 10) me._scrollarea_1_1.ggIsDragging = true;
			var diffX = (eventX - me._scrollarea_1_1.ggDragLastX) * me._scrollarea_1_1.ggHPercentVisible;
			var diffY = (eventY - me._scrollarea_1_1.ggDragLastY) * me._scrollarea_1_1.ggVPercentVisible;
			me._scrollarea_1_1.ggDragInertiaX = -diffX;
			me._scrollarea_1_1.ggDragInertiaY = -diffY;
			me._scrollarea_1_1.ggDragLastX = eventX;
			me._scrollarea_1_1.ggDragLastY = eventY;
			me._scrollarea_1_1.ggScrollByX(-diffX);
			me._scrollarea_1_1.ggScrollByY(-diffY);
		}
		me._scrollarea_1_1__content.mousetouchstart = e => {
			e = e || window.event;
			var t = e.touches;
			me._scrollarea_1_1.ggDragLastX = me._scrollarea_1_1.ggDragStartX = t ? t[0].clientX : e.clientX;
			me._scrollarea_1_1.ggDragLastY = me._scrollarea_1_1.ggDragStartY = t ? t[0].clientY : e.clientY;
			me._scrollarea_1_1__content.onmouseup = me._scrollarea_1_1__content.mousetouchend;
			me._scrollarea_1_1__content.ontouchend = me._scrollarea_1_1__content.mousetouchend;
			me._scrollarea_1_1__content.onmousemove = me._scrollarea_1_1__content.mousetouchmove;
			me._scrollarea_1_1__content.ontouchmove = me._scrollarea_1_1__content.mousetouchmove;
			if (player.getOS() == 1 && navigator.maxTouchPoints > 0) {
				me._scrollarea_1_1__content.onpointerup = me._scrollarea_1_1__content.ontouchend;
				me._scrollarea_1_1__content.onpointermove = me._scrollarea_1_1__content.ontouchmove;
			}
		}
		els.onmousedown = me._scrollarea_1_1__content.mousetouchstart;
		els.ontouchstart = me._scrollarea_1_1__content.mousetouchstart;
		if (player.getOS() == 1 && navigator.maxTouchPoints > 0) {
			els.onpointerdown = me._scrollarea_1_1__content.mousetouchstart;
		}
		el.ggId="Scrollarea 1_1";
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_scrollarea ";
		el.ggType='scrollarea';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='height : 365px;';
		hs+='left : 0px;';
		hs+='overflow : hidden;';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((365px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 100%;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._scrollarea_1_1.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._scrollarea_1_1.ggUpdatePosition=function (useTransition) {
			{
				var horScrollWasVisible = this.ggHorScrollVisible;
				var vertScrollWasVisible = this.ggVertScrollVisible;
				this.ggContent.style.left = '0px';
				this.ggContent.style.top = '0px';
				this.ggContentLeftOffset = 0;
				this.ggContentTopOffset = 0;
				var offsetWidthWithScale = this.getBoundingClientRect().width;
				var offsetHeightWithScale = this.getBoundingClientRect().height;
				var domRectContent = this.ggContent.getBoundingClientRect();
				var minX = 0;
				var minY = 0;
				var maxX = 0;
				var maxY = 0;
				var stack=[];
				stack.push(this.ggContent);
				while(stack.length>0) {
					var e=stack.pop();
					if (e!=this.ggContent && e.getBoundingClientRect && e.style['display']!='none' && (e.offsetWidth != 0 || e.offsetHeight != 0)) {
						var domRectChild = e.getBoundingClientRect();
						var diffX = domRectChild.left - domRectContent.left;
						minX = Math.min(minX, diffX);
						maxX = Math.max(maxX, diffX + domRectChild.width);
						var diffY = domRectChild.top - domRectContent.top;
						minY = Math.min(minY, diffY);
						maxY = Math.max(maxY, diffY + domRectChild.height);
					}
					if (e.hasChildNodes() && e.style['display']!='none' && e.style['overflow']!='hidden') {
						for(var i=0;i<e.childNodes.length;i++) {
							stack.push(e.childNodes[i]);
						}
					}
				}
				if (minX < 0) this.ggContentLeftOffset = -minX;
				if (minY < 0) this.ggContentTopOffset = -minY;
				this.ggContent.style.left = this.ggContentLeftOffset + 'px';
				this.ggContent.style.top = this.ggContentTopOffset + 'px';
				var contentWidth = me._scrollarea_1_1.clientWidth * 0.97;
				this.ggContent.style.width = contentWidth + 'px';
				var contentHeight = maxY - minY;
				this.ggContent.style.height = contentHeight + 'px';
			var scaleX = this.getBoundingClientRect().width / this.offsetWidth;
				this.ggContentWidth = contentWidth / scaleX;
			var scaleY = this.getBoundingClientRect().height / this.offsetHeight;
				this.ggContentHeight = contentHeight / scaleY;
				this.ggContent.style.left = this.ggContentLeftOffset + 'px';
				this.ggContent.style.marginLeft = '0px';
				this.ggContent.style.top = this.ggContentTopOffset + 'px';
				this.ggContent.style.marginTop = '0px';
				if(horScrollWasVisible != me._scrollarea_1_1.ggHorScrollVisible || vertScrollWasVisible != me._scrollarea_1_1.ggVertScrollVisible) {
					skin.updateSize(me._scrollarea_1_1);
					me._scrollarea_1_1.ggUpdatePosition();
				}
			}
		}
		el=me._cloner_1_1=document.createElement('div');
		el.isDragging = function() {
			let scrollerParent = me._cloner_1_1;
			while ((scrollerParent = scrollerParent.parentNode) != null) {
				if (scrollerParent.hasOwnProperty('ggIsDragging') && scrollerParent.ggIsDragging == true) return true;
			}
			return false;
		}
		el.ggNumRepeat = 1;
		el.ggNumRows = 0;
		el.ggNumCols = 0;
		el.ggCloneOffset = 0;
		el.ggCloneOffsetChanged = false;
		el.ggWidth = 180;
		el.ggHeight = 36;
		el.ggUpdating = false;
		el.ggFilter = [];
		el.ggFilterHsSkinId = '';
		el.ggInstances = [];
		el.ggNumFilterPassed = 0;
		el.getFilteredNodes = function(tourNodes, filter) {
			var filteredNodes = [];
			for (var i = 0; i < tourNodes.length; i++) {
				var nodeId = tourNodes[i];
				var passed = true;
				var nodeData = player.getNodeUserdata(nodeId);
				if (filter.length > 0) {
					for (var j=0; j < filter.length; j++) {
						if (nodeData['tags'].indexOf(filter[j].trim()) == -1) passed = false;
					}
				}
				if (passed) {
					filteredNodes.push(nodeId);
				}
			}
			return filteredNodes;
		}
		el.ggUpdate = function(filter) {
			if(me._cloner_1_1.ggUpdating == true) return;
			me._cloner_1_1.ggUpdating = true;
			var el=me._cloner_1_1;
			var curNumCols = 0;
			curNumCols = me._cloner_1_1.ggNumRepeat;
			if (curNumCols < 1) curNumCols = 1;
			if (typeof filter=='object') {
				el.ggFilter = filter;
			} else {
				filter = el.ggFilter;
			};
			if (me.ggTag) filter.push(me.ggTag);
			filter=filter.sort();
			if ((el.ggNumCols == curNumCols) && (el.ggInstances.length > 0) && (filter.length === el.ggCurrentFilter.length) && (filter.every(function(value, index) { return value === el.ggCurrentFilter[index] }) )) {
				me._cloner_1_1.ggUpdating = false;
				return;
			} else {
				el.ggNumRows = 1;
				el.ggNumCols = curNumCols;
			var centerOffsetHor = 0;
			var centerOffsetVert = 0;
				me._cloner_1_1.ggCloneOffsetChanged = false;
			}
			el.ggCurrentFilter = filter;
			el.ggInstances = [];
			if (el.hasChildNodes() == true) {
				while (el.firstChild) {
					el.removeChild(el.firstChild);
				}
			}
			var tourNodes = player.getNodeIds();
			var row = 0;
			var column = 0;
			var currentIndex = 0;
			var keepCloning = true;
			tourNodes = me._cloner_1_1.getFilteredNodes(tourNodes, filter);
			me._cloner_1_1.ggNumFilterPassed = tourNodes.length;
			for (var i = 0; i < tourNodes.length; i++) {
				var nodeId = tourNodes[i];
				var nodeData = player.getNodeUserdata(nodeId);
				if (!keepCloning || i < me._cloner_1_1.ggCloneOffset) continue;
				var parameter={};
				parameter.top = centerOffsetVert + (row * me._cloner_1_1.ggHeight) + 'px';
				parameter.left = centerOffsetHor + (column * me._cloner_1_1.ggWidth) + 'px';
				parameter.width='100%';
				parameter.height=me._cloner_1_1.ggHeight + 'px';
				parameter.index=currentIndex;
				parameter.title=nodeData['title'];
				var inst = new SkinCloner_cloner_1_1_Class(nodeId, me, el, parameter);
				currentIndex++;
				el.ggInstances.push(inst);
				el.appendChild(inst.__div);
				inst.__div.ggObj=inst;
				skin.updateSize(inst.__div);
				column++;
				if (column >= el.ggNumCols) {
					column = 0;
					row++;
					el.ggNumRows++;
				}
			}
			me._cloner_1_1.ggNodeCount = me._cloner_1_1.ggNumFilterPassed;
			me._cloner_1_1.ggUpdating = false;
			player.triggerEvent('clonerchanged');
			if (me._cloner_1_1.parentNode && me._cloner_1_1.parentNode.classList.contains('ggskin_subelement') && me._cloner_1_1.parentNode.parentNode.classList.contains('ggskin_scrollarea')) me._cloner_1_1.parentNode.parentNode.ggUpdatePosition();
		}
		el.ggFilter = [];
		el.ggId="Cloner 1_1";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_cloner ";
		el.ggType='cloner';
		hs ='';
		hs+='height : 36px;';
		hs+='left : 0px;';
		hs+='overflow : visible;';
		hs+='position : absolute;';
		hs+='top : 0px;';
		hs+='visibility : inherit;';
		hs+='width : 100%;';
		hs+='pointer-events:none;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._cloner_1_1.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._cloner_1_1.ggUpdateConditionNodeChange=function () {
			var cnode=player.getCurrentNode();
			for(var i=0; i<me._cloner_1_1.childNodes.length; i++) {
				var child=me._cloner_1_1.childNodes[i];
				if (child.ggObj && child.ggObj.ggNodeId==cnode) {
			        var childOffX = child.offsetLeft;
			        var childOffY = child.offsetTop;
					var p = child.parentElement;
			        while (p != null && p!==this.divSkin) {
						if (p.ggType && p.ggType == 'scrollarea') {
							p.ggScrollIntoView(childOffX, childOffY, child.clientWidth, child.clientHeight);
						}
						childOffX += p.offsetLeft;
						childOffY += p.offsetTop;
						p = p.parentElement;
					}
				}
			}
		}
		me._cloner_1_1.ggUpdatePosition=function (useTransition) {
			var pw = this.parentNode.clientWidth;
			this.ggWidth = (pw*100)/100.0;
			me._cloner_1_1.ggUpdate();
		}
		me._scrollarea_1_1__content.appendChild(me._cloner_1_1);
		me._menu_botoes_1.appendChild(me._scrollarea_1_1);
		el=me._line_1=document.createElement('div');
		el.ggId="Line_1";
		el.ggDy=178;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #0d0d0d;';
		hs+='border : 0px solid #000000;';
		hs+='cursor : default;';
		hs+='height : 3px;';
		hs+='left : 0px;';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((3px + 0px) / 2) + 178px);';
		hs+='visibility : inherit;';
		hs+='width : 100%;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._line_1.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._line_1.ggUpdatePosition=function (useTransition) {
		}
		me._menu_botoes_1.appendChild(me._line_1);
		me._menu_mobile.appendChild(me._menu_botoes_1);
		el=me._ct_endereco_mobile=document.createElement('div');
		el.ggId="CT_ENDERECO_MOBILE";
		el.ggDx=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #f26513;';
		hs+='border : 0px solid #000000;';
		hs+='cursor : default;';
		hs+='height : 60px;';
		hs+='left : calc(50% - ((100% + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : 115px;';
		hs+='visibility : inherit;';
		hs+='width : 100%;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._ct_endereco_mobile.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._ct_endereco_mobile.ggUpdatePosition=function (useTransition) {
		}
		el=me._txt_endereo_mobile=document.createElement('div');
		els=me._txt_endereo_mobile__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="TXT_ENDERE\xc7O_MOBILE";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text titulo_1";
		el.ggType='text';
		hs ='';
		hs+='color : rgba(255,255,255,1);';
		hs+='height : auto;';
		hs+='left : -1px;';
		hs+='position : absolute;';
		hs+='top : 24px;';
		hs+='visibility : inherit;';
		hs+='width : auto;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='cursor: default;';
		hs+='width: auto;';
		hs+='height: auto;';
		hs+='border : 0px solid #000000;';
		hs+='cursor : default;';
		hs+='font-size: 12px;';
		hs+='font-weight: 500;';
		hs+='text-align: left;';
		hs+='white-space: pre;';
		hs+='padding: 0px 0px 0px 10px;';
		hs+='overflow: hidden;';
		els.setAttribute('style',hs);
		me._txt_endereo_mobile.ggUpdateText=function() {
			var params = [];
			var hs = player._("Rua Travessa Cana\xe3, 441\nNova Cana\xe3", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._txt_endereo_mobile.ggUpdateText();
		el.appendChild(els);
		me._txt_endereo_mobile.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._txt_endereo_mobile.ggUpdatePosition=function (useTransition) {
		}
		me._ct_endereco_mobile.appendChild(me._txt_endereo_mobile);
		el=me._unidade_mobile=document.createElement('div');
		els=me._unidade_mobile__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="UNIDADE_MOBILE";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text titulo_1";
		el.ggType='text';
		hs ='';
		hs+='color : rgba(255,255,255,1);';
		hs+='height : auto;';
		hs+='left : 0px;';
		hs+='position : absolute;';
		hs+='top : 6px;';
		hs+='visibility : inherit;';
		hs+='width : auto;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='cursor: default;';
		hs+='width: auto;';
		hs+='height: auto;';
		hs+='border : 0px solid #000000;';
		hs+='cursor : default;';
		hs+='font-size: 8px;';
		hs+='font-weight: 500;';
		hs+='text-align: left;';
		hs+='white-space: pre;';
		hs+='padding: 0px 0px 0px 10px;';
		hs+='overflow: hidden;';
		els.setAttribute('style',hs);
		me._unidade_mobile.ggUpdateText=function() {
			var params = [];
			var hs = player._("Unidade:", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._unidade_mobile.ggUpdateText();
		el.appendChild(els);
		me._unidade_mobile.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._unidade_mobile.ggUpdatePosition=function (useTransition) {
		}
		me._ct_endereco_mobile.appendChild(me._unidade_mobile);
		el=me._image_2_mobile=document.createElement('div');
		els=me._image_2_mobile__img=document.createElement('img');
		els.className='ggskin ggskin_image_2_mobile';
		hs='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAsTAAALEwEAmpwYAAAFJGlUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4gPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iQWRvYmUgWE1QIENvcmUgOS4xLWMwMDIgNzkuZjM1NGVmYywgMjAyMy8xMS8wOS0xMjo0MDoyNyAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YW'+
			'JvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczpkYz0iaHR0cDovL3B1cmwub3JnL2RjL2VsZW1lbnRzLzEuMS8iIHhtbG5zOnBob3Rvc2hvcD0iaHR0cDovL25zLmFkb2JlLmNvbS9waG90b3Nob3AvMS4wLyIgeG1sbnM6eG1wTU09Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9tbS8iIHhtbG5zOnN0RXZ0PSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvc1R5cGUvUmVzb3VyY2VFdmVudCMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIDI1LjUgKDIwMjQwMTExLm0uMjQ2MiBlODFkZjAzKSAgKFdpbmRvd3MpIiB4bXA6Q3Jl'+
			'YXRlRGF0ZT0iMjAyNC0wMS0xNFQxNjowMjozOC0wMzowMCIgeG1wOk1vZGlmeURhdGU9IjIwMjQtMDEtMTRUMTY6MDM6MjktMDM6MDAiIHhtcDpNZXRhZGF0YURhdGU9IjIwMjQtMDEtMTRUMTY6MDM6MjktMDM6MDAiIGRjOmZvcm1hdD0iaW1hZ2UvcG5nIiBwaG90b3Nob3A6Q29sb3JNb2RlPSIzIiB4bXBNTTpJbnN0YW5jZUlEPSJ4bXAuaWlkOjE4M2RkNWI1LTBlNzgtYjQ0Mi05MWFmLWQyZDFlODE2M2VhYiIgeG1wTU06RG9jdW1lbnRJRD0ieG1wLmRpZDoxODNkZDViNS0wZTc4LWI0NDItOTFhZi1kMmQxZTgxNjNlYWIiIHhtcE1NOk9yaWdpbmFsRG9jdW1lbnRJRD0ieG1wLmRpZDoxODNkZD'+
			'ViNS0wZTc4LWI0NDItOTFhZi1kMmQxZTgxNjNlYWIiPiA8eG1wTU06SGlzdG9yeT4gPHJkZjpTZXE+IDxyZGY6bGkgc3RFdnQ6YWN0aW9uPSJjcmVhdGVkIiBzdEV2dDppbnN0YW5jZUlEPSJ4bXAuaWlkOjE4M2RkNWI1LTBlNzgtYjQ0Mi05MWFmLWQyZDFlODE2M2VhYiIgc3RFdnQ6d2hlbj0iMjAyNC0wMS0xNFQxNjowMjozOC0wMzowMCIgc3RFdnQ6c29mdHdhcmVBZ2VudD0iQWRvYmUgUGhvdG9zaG9wIDI1LjUgKDIwMjQwMTExLm0uMjQ2MiBlODFkZjAzKSAgKFdpbmRvd3MpIi8+IDwvcmRmOlNlcT4gPC94bXBNTTpIaXN0b3J5PiA8L3JkZjpEZXNjcmlwdGlvbj4gPC9yZGY6UkRGPiA8L3g6'+
			'eG1wbWV0YT4gPD94cGFja2V0IGVuZD0iciI/PpHlE+0AAAPxSURBVHic7dtbiFZVFAfw32cTMhHjQ0g4UdigRD1YFlJBkb1EZT0MSDeIKMgieigiiKJ66kZvSRDUQ4gyQRFFYoHUgxhFZlMR4djNMMaSHmoI7OK0e9gWH5Uz376cc4TxDwMD31r/vdafffZZe+19eiEECxmLug6gaxwXoOsAusaCF2Co5fEW43ycg9OwFD38iGlMYTd+aSugNgTo4TrcgrUYnsd+FjuxBZtxqMnghBCa/Ls3hDAT8vFHCOGxEMLipmLsNVQHXIuXcFIlvoANeKES3z9oQoBncVdt0iN4DeM1CWsL8CaurEn4P/gEF+HXGmQ1BdiKdbXI5sGk+DYpRq06YKP2kofVeLUGUQ0B1uPuCjypGMc9pSSlj8AwvsRoaSCZOIwV+DaXoHQGPK'+
			'C75ImF3KMlBCUz4GTswyklAVTCSnEmJqOkFL5BfvJ7xVJ3Cn9iTCyXc1f2m+XOhIIycmtmeXv7HJzXhBBmMzgnc/PIfQSGsV/6DBgXq7m5sAYfZMQ0hm9SnXIXwVXSk3/E/MnDLtyaGpDMxydXgJWJ9t/j6QT7F/FR4hhnJdojX4AzEu23Sa/d30i0Pz3RHvkCLE20/yxjjFSfJRljZAuQ6pez0qb69DLGyBbgYKJ96ppBLHFTMJMxRrYA+xPtr8gY46pE+9SYkC/AF4n2K3BHgv3VuCxxjKlEe+TvBZbgO3E/kIILzP96G8Wn0uuMs7En0Sd7BvwsFiyp2CXuIY6GtfhcevJ7ZSRP2WZoOy5P9FmECTws9vz3iKv9mbgeF2bG8namX9F2eJXYoDwWsE4stpJR2hH6GOeWEFTAQbEy/S3HubQjNFHoXwOvyEye8hkw'+
			'KnaFTiwhKcQafJjrXDoDpsXFrCtsV5A8ddriGytw5OKZUoIaAkzi5Qo8qXhPPI0qQq2Toacq8bQ+Zi0BdmNTJa5B8A5er0FU83B0TOzNZ+3LE3GpeIukGDUvSX2NxyvyHQ2bVEqe+vcDhsSt8vKapH04JG6tp2sR1r4mdxj3V+bsx4MqJk8zV2SIr8X1lTnfx8WVORsTYLm4IJ5QkfMSvFuRD83dFN2H+yryPamB5GluBvyNLbipkGOH9P7gwGhagBGx67Ms039W7PWlNmEHRtOXpWdwW4H/nRpMnnZui7+FJzL8NmvgZui/0fQj0I8dYgk7CL4Sb5T/3lw4EW0KsExcD0YGsB3k/KAK2vxg4gBuHMBug5aSp/0vRrbhoTl+fw7PtxQL2n0E+jHhvydEOw2+RlRDVwIQp/nqI/8fEBe9n9oOoksBThUPWIdwno5Omd'+
			'r+aKofP4jX5kZ0eMTW5Qw4JrDgvxs8LkDXAXSNBS/AX+WOgGR/t7piAAAAAElFTkSuQmCC';
		els.setAttribute('src',hs);
		els.ggNormalSrc=hs;
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els.className='ggskin ggskin_image';
		els['ondragstart']=function() { return false; };
		player.checkLoaded.push(els);
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Image 2_MOBILE";
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_image ";
		el.ggType='image';
		hs ='';
		hs+='cursor : pointer;';
		hs+='height : 22px;';
		hs+='position : absolute;';
		hs+='right : 5px;';
		hs+='top : calc(50% - ((22px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 22px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._image_2_mobile.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._image_2_mobile.onclick=function (e) {
			player.setVariableValue('vis_localizacao', true);
			player.setVariableValue('vis_menumobile', false);
			if (player.transitionsDisabled) {
				me._icon_menu_mobile.style.transition='none';
			} else {
				me._icon_menu_mobile.style.transition='all 500ms ease 0ms';
			}
			me._icon_menu_mobile.style.opacity='1';
			me._icon_menu_mobile.style.visibility=me._icon_menu_mobile.ggVisible?'inherit':'hidden';
			if (player.transitionsDisabled) {
				me._logo_mobile_mini.style.transition='none';
			} else {
				me._logo_mobile_mini.style.transition='all 500ms ease 0ms';
			}
			me._logo_mobile_mini.style.opacity='1';
			me._logo_mobile_mini.style.visibility=me._logo_mobile_mini.ggVisible?'inherit':'hidden';
		}
		me._image_2_mobile.ggUpdatePosition=function (useTransition) {
		}
		me._ct_endereco_mobile.appendChild(me._image_2_mobile);
		me._menu_mobile.appendChild(me._ct_endereco_mobile);
		el=me._img_mobile=document.createElement('div');
		els=me._img_mobile__img=document.createElement('img');
		els.className='ggskin ggskin_img_mobile';
		hs=basePath + 'images/img_mobile.png';
		els.setAttribute('src',hs);
		els.ggNormalSrc=hs;
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els.className='ggskin ggskin_image';
		els['ondragstart']=function() { return false; };
		player.checkLoaded.push(els);
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="IMG_MOBILE";
		el.ggDx=5;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_image ";
		el.ggType='image';
		hs ='';
		hs+='height : 84px;';
		hs+='left : calc(50% - ((120px + 0px) / 2) + 5px);';
		hs+='position : absolute;';
		hs+='top : 15px;';
		hs+='visibility : inherit;';
		hs+='width : 120px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._img_mobile.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._img_mobile.ggUpdatePosition=function (useTransition) {
		}
		me._menu_mobile.appendChild(me._img_mobile);
		el=me._image_6_1=document.createElement('div');
		els=me._image_6_1__img=document.createElement('img');
		els.className='ggskin ggskin_image_6_1';
		hs='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAsTAAALEwEAmpwYAAAHAmlUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4gPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iQWRvYmUgWE1QIENvcmUgOS4xLWMwMDIgNzkuZjM1NGVmYywgMjAyMy8xMS8wOS0xMjo0MDoyNyAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YW'+
			'JvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczpkYz0iaHR0cDovL3B1cmwub3JnL2RjL2VsZW1lbnRzLzEuMS8iIHhtbG5zOnBob3Rvc2hvcD0iaHR0cDovL25zLmFkb2JlLmNvbS9waG90b3Nob3AvMS4wLyIgeG1sbnM6eG1wTU09Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9tbS8iIHhtbG5zOnN0RXZ0PSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvc1R5cGUvUmVzb3VyY2VFdmVudCMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIDI0LjYgKDIwMjMwNTI0Lm0uMjE4NSAwZTcxMzlkKSAgKFdpbmRvd3MpIiB4bXA6Q3Jl'+
			'YXRlRGF0ZT0iMjAyMy0wNy0xMFQxNDo1MToxNi0wMzowMCIgeG1wOk1vZGlmeURhdGU9IjIwMjQtMDEtMThUMDg6NTk6MzktMDM6MDAiIHhtcDpNZXRhZGF0YURhdGU9IjIwMjQtMDEtMThUMDg6NTk6MzktMDM6MDAiIGRjOmZvcm1hdD0iaW1hZ2UvcG5nIiBwaG90b3Nob3A6Q29sb3JNb2RlPSIzIiB4bXBNTTpJbnN0YW5jZUlEPSJ4bXAuaWlkOjgyOGJhOTNlLTE4YTQtYmE0ZC1hOTBiLWM3MTJkOWIxNzJiYSIgeG1wTU06RG9jdW1lbnRJRD0iYWRvYmU6ZG9jaWQ6cGhvdG9zaG9wOjM5N2FhNTM1LTVjMGItNDU0OS1hMDhkLWNmMjNmNTE2YjkxMSIgeG1wTU06T3JpZ2luYWxEb2N1bWVudElEPS'+
			'J4bXAuZGlkOmFjN2ZiMjM0LTNiNzMtZGI0Mi05ZmVkLTcxNDE4YThjMTQ5YiI+IDx4bXBNTTpIaXN0b3J5PiA8cmRmOlNlcT4gPHJkZjpsaSBzdEV2dDphY3Rpb249ImNyZWF0ZWQiIHN0RXZ0Omluc3RhbmNlSUQ9InhtcC5paWQ6YWM3ZmIyMzQtM2I3My1kYjQyLTlmZWQtNzE0MThhOGMxNDliIiBzdEV2dDp3aGVuPSIyMDIzLTA3LTEwVDE0OjUxOjE2LTAzOjAwIiBzdEV2dDpzb2Z0d2FyZUFnZW50PSJBZG9iZSBQaG90b3Nob3AgMjQuNiAoMjAyMzA1MjQubS4yMTg1IDBlNzEzOWQpICAoV2luZG93cykiLz4gPHJkZjpsaSBzdEV2dDphY3Rpb249InNhdmVkIiBzdEV2dDppbnN0YW5jZUlEPSJ4'+
			'bXAuaWlkOjg5NTNiZjhmLThjNTEtY2Q0MC05NDNhLTA4YTgxZjM2MDAxOCIgc3RFdnQ6d2hlbj0iMjAyMy0wNy0zMVQxNjowMzoxMC0wMzowMCIgc3RFdnQ6c29mdHdhcmVBZ2VudD0iQWRvYmUgUGhvdG9zaG9wIDI0LjYgKDIwMjMwNTI0Lm0uMjE4NSAwZTcxMzlkKSAgKFdpbmRvd3MpIiBzdEV2dDpjaGFuZ2VkPSIvIi8+IDxyZGY6bGkgc3RFdnQ6YWN0aW9uPSJzYXZlZCIgc3RFdnQ6aW5zdGFuY2VJRD0ieG1wLmlpZDo4MjhiYTkzZS0xOGE0LWJhNGQtYTkwYi1jNzEyZDliMTcyYmEiIHN0RXZ0OndoZW49IjIwMjQtMDEtMThUMDg6NTk6MzktMDM6MDAiIHN0RXZ0OnNvZnR3YXJlQWdlbnQ9Ik'+
			'Fkb2JlIFBob3Rvc2hvcCAyNS41ICgyMDI0MDExMy5tLjI0NjQgMzMwMWVlOCkgIChXaW5kb3dzKSIgc3RFdnQ6Y2hhbmdlZD0iLyIvPiA8L3JkZjpTZXE+IDwveG1wTU06SGlzdG9yeT4gPC9yZGY6RGVzY3JpcHRpb24+IDwvcmRmOlJERj4gPC94OnhtcG1ldGE+IDw/eHBhY2tldCBlbmQ9InIiPz7v2X57AAAEcklEQVR4nO2bz2tdRRTHP9EXQbAg1B/oQgXFYn2xRhHErVa6sSAiCIIbQdGF4l+gu3bXhf4DLqRQqqhQ0wRXTbHW1hiTuFDQaq0keRENmIXio18Xk2tuX969c869c3MDyReG8GDOmXPOnB9zz0xGJLGTcV3bArSNXQO0LUDb2DVA2wK0jR1vgI5z/lPAXcAScBq4mlyi6ngSuBtYBj4H/rEQ'+
			'eQzwOvA8GwbYBxzzydgYXgZeZMMAY8BRE6Uky/hQw3FR0qiRR1PjVIFs5yz0sQmjkl4pWCDDgqROS8pPRWQ7ImlvHQMckjQbWUSSvmpB+Y8Mcq1Ieq2MT6wK7APuNETSY8AcMGqKu/qYAJ41zLsFuK9sQswAlwgJz4IxYIbmjTAFHDLO/QO4XDoj4majkt4yuFoe8w26/WmnLO9KurWMp3VhSx7I46zSV4fjThmWJO2J8bUu3lHYWQ/mlc4IsWw/iGVJt1t4W4/CfeBh4LxxPkAX+AYYcdAMwxRw0DH/V+AhwoEojgq74fWE6Ro773X7nqSbPWtUEaojac4p2Jz84TDhXMPs9vlRdWc6kmacAnpywqST96IqKK8aBsjGF05BFww8vaXuZzndPj/qGuB6+cPhgoo9wXK8zWNZ0m11dBiRarfFO4Rs33XQLADjhOqSwZ'+
			'vtVwinT1u2L0CKjlCfoMwZB00XmM399ir/IwmUB5J4QB7z+DzhONAD3nTQrAD3An85aAqR2gAdwgfRWEqmOfTwHHIMSN0U7QOPEHJCaiwCB0ioPKT3gDy+JhgjBRaB/cBqIn7/o8m2+OOEnFAXPUKSXU3AaxOa9ACoViLzSFLqytD0xUifoMD7FWinCC34xpSHrbsZ+rMCzRrwd2pBBtF0CID/kJPHAiGR/ptOnGvRtAdMUl15CLljBrghjTib0aQBPgGeTsCnC3yZgM9QNGWAU8DhhPzGCdUkecu9iRxQJ+ZjGPYVWQupPcCr/DTwsWP+4FdkfdRpJgyMD5zNjF6O1ttoPaNEF7KpQsC784NfdVVOjN8RwqFWiUwRAl7lr7D5kzZrqlxw8HmQUCK9r1yuRU0XOuF03WXFG5jeHqPpIUTRqKN80cuMIlj79lXuHWZV'+
			'8RquqvKN3dVpwwjfOteodBdZJQd4Y/4n4AF8X3V9Qvdn2kGT3UX64LTYSeeu9BR5o2MY3hJ5Xo4SuZ3cPmVOMIeDNQQm8PftUzUws0brWQdNl9CTjOtnsNJLFXb+pgQ7nyIc3o7JErPQQeANh+WzE96ag8aDcXyN1leBF8omxAywn9CXsyD5pcUQZOEwZ5x/B3B/2YSYAS4DvxsW+g1/qauKrERajs2rBNkKETPAJPGObg94lPAmbyvxBKE/UIYTwMnSGcbkc64gyVxRmlJXp0QWvVS5JOnGGA/PYkck/SBpbZ35sViG3cLxjqTv12X7RdJ7FuUlXz9gL/AMcA/hru7T9b/bAXuA5wiyLQGfEXsiu46tuBfY1tjx/zO0a4C2BWgbuwZoW4C2seMN8B858FZlyY5rUgAAAABJRU5ErkJggg==';
		els.setAttribute('src',hs);
		els.ggNormalSrc=hs;
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els.className='ggskin ggskin_image';
		els['ondragstart']=function() { return false; };
		player.checkLoaded.push(els);
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Image 6_1";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_image ";
		el.ggType='image';
		hs ='';
		hs+='bottom : 10px;';
		hs+='cursor : pointer;';
		hs+='height : 20px;';
		hs+='position : absolute;';
		hs+='right : 10px;';
		hs+='visibility : inherit;';
		hs+='width : 20px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._image_6_1.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._image_6_1.onclick=function (e) {
			player.setVariableValue('vis_menumobile', false);
			if (player.transitionsDisabled) {
				me._icon_menu_mobile.style.transition='none';
			} else {
				me._icon_menu_mobile.style.transition='all 500ms ease 0ms';
			}
			me._icon_menu_mobile.style.opacity='1';
			me._icon_menu_mobile.style.visibility=me._icon_menu_mobile.ggVisible?'inherit':'hidden';
			if (player.transitionsDisabled) {
				me._logo_mobile_mini.style.transition='none';
			} else {
				me._logo_mobile_mini.style.transition='all 500ms ease 0ms';
			}
			me._logo_mobile_mini.style.opacity='1';
			me._logo_mobile_mini.style.visibility=me._logo_mobile_mini.ggVisible?'inherit':'hidden';
		}
		me._image_6_1.ggUpdatePosition=function (useTransition) {
		}
		me._menu_mobile.appendChild(me._image_6_1);
		me.divSkin.appendChild(me._menu_mobile);
		el=me._localizacaomobile=document.createElement('div');
		el.ggId="LOCALIZACAO-MOBILE";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=false;
		el.className="ggskin ggskin_container ";
		el.ggType='container';
		hs ='';
		hs+='height : calc(100% - 35px);';
		hs+='left : 0px;';
		hs+='opacity : 0;';
		hs+='position : absolute;';
		hs+='top : 35px;';
		hs+='visibility : hidden;';
		hs+='width : 100%;';
		hs+='pointer-events:none;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='0% 0%';
		me._localizacaomobile.ggIsActive=function() {
			return false;
		}
		el.ggElementNodeId=function() {
			return player.getCurrentNode();
		}
		me._localizacaomobile.logicBlock_visible = function() {
			var newLogicStateVisible;
			if (
				((player.getViewerSize().width < 600))
			)
			{
				newLogicStateVisible = 0;
			}
			else {
				newLogicStateVisible = -1;
			}
			if (me._localizacaomobile.ggCurrentLogicStateVisible != newLogicStateVisible) {
				me._localizacaomobile.ggCurrentLogicStateVisible = newLogicStateVisible;
				me._localizacaomobile.style.transition='opacity 500ms ease 0ms';
				if (me._localizacaomobile.ggCurrentLogicStateVisible == 0) {
					me._localizacaomobile.style.visibility=(Number(me._localizacaomobile.style.opacity)>0||!me._localizacaomobile.style.opacity)?'inherit':'hidden';
					me._localizacaomobile.ggVisible=true;
				}
				else {
					me._localizacaomobile.style.visibility="hidden";
					me._localizacaomobile.ggVisible=false;
				}
			}
		}
		me._localizacaomobile.logicBlock_visible();
		me._localizacaomobile.logicBlock_alpha = function() {
			var newLogicStateAlpha;
			if (
				((player.getVariableValue('vis_localizacao') == true))
			)
			{
				newLogicStateAlpha = 0;
			}
			else {
				newLogicStateAlpha = -1;
			}
			if (me._localizacaomobile.ggCurrentLogicStateAlpha != newLogicStateAlpha) {
				me._localizacaomobile.ggCurrentLogicStateAlpha = newLogicStateAlpha;
				me._localizacaomobile.style.transition='opacity 500ms ease 0ms';
				if (me._localizacaomobile.ggCurrentLogicStateAlpha == 0) {
					me._localizacaomobile.style.visibility=me._localizacaomobile.ggVisible?'inherit':'hidden';
					me._localizacaomobile.style.opacity=1;
				}
				else {
					setTimeout(function() { if (me._localizacaomobile.style.opacity == 0.0) { me._localizacaomobile.style.visibility="hidden"; } }, 505);
					me._localizacaomobile.style.opacity=0;
				}
			}
		}
		me._localizacaomobile.logicBlock_alpha();
		me._localizacaomobile.ggUpdatePosition=function (useTransition) {
		}
		el=me._backlocalizacao_1=document.createElement('div');
		el.ggId="BACK-LOCALIZACAO_1";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #f26513;';
		hs+='border : 0px solid #000000;';
		hs+='cursor : default;';
		hs+='height : 100%;';
		hs+='left : calc(50% - ((100% + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((100% + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 100%;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._backlocalizacao_1.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._backlocalizacao_1.ggUpdatePosition=function (useTransition) {
		}
		el=me._image_6_2=document.createElement('div');
		els=me._image_6_2__img=document.createElement('img');
		els.className='ggskin ggskin_image_6_2';
		hs='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAsTAAALEwEAmpwYAAAHAmlUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4gPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iQWRvYmUgWE1QIENvcmUgOS4xLWMwMDIgNzkuZjM1NGVmYywgMjAyMy8xMS8wOS0xMjo0MDoyNyAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YW'+
			'JvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczpkYz0iaHR0cDovL3B1cmwub3JnL2RjL2VsZW1lbnRzLzEuMS8iIHhtbG5zOnBob3Rvc2hvcD0iaHR0cDovL25zLmFkb2JlLmNvbS9waG90b3Nob3AvMS4wLyIgeG1sbnM6eG1wTU09Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9tbS8iIHhtbG5zOnN0RXZ0PSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvc1R5cGUvUmVzb3VyY2VFdmVudCMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIDI0LjYgKDIwMjMwNTI0Lm0uMjE4NSAwZTcxMzlkKSAgKFdpbmRvd3MpIiB4bXA6Q3Jl'+
			'YXRlRGF0ZT0iMjAyMy0wNy0xMFQxNDo1MToxNi0wMzowMCIgeG1wOk1vZGlmeURhdGU9IjIwMjQtMDEtMThUMDg6NTk6MzktMDM6MDAiIHhtcDpNZXRhZGF0YURhdGU9IjIwMjQtMDEtMThUMDg6NTk6MzktMDM6MDAiIGRjOmZvcm1hdD0iaW1hZ2UvcG5nIiBwaG90b3Nob3A6Q29sb3JNb2RlPSIzIiB4bXBNTTpJbnN0YW5jZUlEPSJ4bXAuaWlkOjgyOGJhOTNlLTE4YTQtYmE0ZC1hOTBiLWM3MTJkOWIxNzJiYSIgeG1wTU06RG9jdW1lbnRJRD0iYWRvYmU6ZG9jaWQ6cGhvdG9zaG9wOjM5N2FhNTM1LTVjMGItNDU0OS1hMDhkLWNmMjNmNTE2YjkxMSIgeG1wTU06T3JpZ2luYWxEb2N1bWVudElEPS'+
			'J4bXAuZGlkOmFjN2ZiMjM0LTNiNzMtZGI0Mi05ZmVkLTcxNDE4YThjMTQ5YiI+IDx4bXBNTTpIaXN0b3J5PiA8cmRmOlNlcT4gPHJkZjpsaSBzdEV2dDphY3Rpb249ImNyZWF0ZWQiIHN0RXZ0Omluc3RhbmNlSUQ9InhtcC5paWQ6YWM3ZmIyMzQtM2I3My1kYjQyLTlmZWQtNzE0MThhOGMxNDliIiBzdEV2dDp3aGVuPSIyMDIzLTA3LTEwVDE0OjUxOjE2LTAzOjAwIiBzdEV2dDpzb2Z0d2FyZUFnZW50PSJBZG9iZSBQaG90b3Nob3AgMjQuNiAoMjAyMzA1MjQubS4yMTg1IDBlNzEzOWQpICAoV2luZG93cykiLz4gPHJkZjpsaSBzdEV2dDphY3Rpb249InNhdmVkIiBzdEV2dDppbnN0YW5jZUlEPSJ4'+
			'bXAuaWlkOjg5NTNiZjhmLThjNTEtY2Q0MC05NDNhLTA4YTgxZjM2MDAxOCIgc3RFdnQ6d2hlbj0iMjAyMy0wNy0zMVQxNjowMzoxMC0wMzowMCIgc3RFdnQ6c29mdHdhcmVBZ2VudD0iQWRvYmUgUGhvdG9zaG9wIDI0LjYgKDIwMjMwNTI0Lm0uMjE4NSAwZTcxMzlkKSAgKFdpbmRvd3MpIiBzdEV2dDpjaGFuZ2VkPSIvIi8+IDxyZGY6bGkgc3RFdnQ6YWN0aW9uPSJzYXZlZCIgc3RFdnQ6aW5zdGFuY2VJRD0ieG1wLmlpZDo4MjhiYTkzZS0xOGE0LWJhNGQtYTkwYi1jNzEyZDliMTcyYmEiIHN0RXZ0OndoZW49IjIwMjQtMDEtMThUMDg6NTk6MzktMDM6MDAiIHN0RXZ0OnNvZnR3YXJlQWdlbnQ9Ik'+
			'Fkb2JlIFBob3Rvc2hvcCAyNS41ICgyMDI0MDExMy5tLjI0NjQgMzMwMWVlOCkgIChXaW5kb3dzKSIgc3RFdnQ6Y2hhbmdlZD0iLyIvPiA8L3JkZjpTZXE+IDwveG1wTU06SGlzdG9yeT4gPC9yZGY6RGVzY3JpcHRpb24+IDwvcmRmOlJERj4gPC94OnhtcG1ldGE+IDw/eHBhY2tldCBlbmQ9InIiPz7v2X57AAAEcklEQVR4nO2bz2tdRRTHP9EXQbAg1B/oQgXFYn2xRhHErVa6sSAiCIIbQdGF4l+gu3bXhf4DLqRQqqhQ0wRXTbHW1hiTuFDQaq0keRENmIXio18Xk2tuX969c869c3MDyReG8GDOmXPOnB9zz0xGJLGTcV3bArSNXQO0LUDb2DVA2wK0jR1vgI5z/lPAXcAScBq4mlyi6ngSuBtYBj4H/rEQ'+
			'eQzwOvA8GwbYBxzzydgYXgZeZMMAY8BRE6Uky/hQw3FR0qiRR1PjVIFs5yz0sQmjkl4pWCDDgqROS8pPRWQ7ImlvHQMckjQbWUSSvmpB+Y8Mcq1Ieq2MT6wK7APuNETSY8AcMGqKu/qYAJ41zLsFuK9sQswAlwgJz4IxYIbmjTAFHDLO/QO4XDoj4majkt4yuFoe8w26/WmnLO9KurWMp3VhSx7I46zSV4fjThmWJO2J8bUu3lHYWQ/mlc4IsWw/iGVJt1t4W4/CfeBh4LxxPkAX+AYYcdAMwxRw0DH/V+AhwoEojgq74fWE6Ro773X7nqSbPWtUEaojac4p2Jz84TDhXMPs9vlRdWc6kmacAnpywqST96IqKK8aBsjGF05BFww8vaXuZzndPj/qGuB6+cPhgoo9wXK8zWNZ0m11dBiRarfFO4Rs33XQLADjhOqSwZ'+
			'vtVwinT1u2L0CKjlCfoMwZB00XmM399ir/IwmUB5J4QB7z+DzhONAD3nTQrAD3An85aAqR2gAdwgfRWEqmOfTwHHIMSN0U7QOPEHJCaiwCB0ioPKT3gDy+JhgjBRaB/cBqIn7/o8m2+OOEnFAXPUKSXU3AaxOa9ACoViLzSFLqytD0xUifoMD7FWinCC34xpSHrbsZ+rMCzRrwd2pBBtF0CID/kJPHAiGR/ptOnGvRtAdMUl15CLljBrghjTib0aQBPgGeTsCnC3yZgM9QNGWAU8DhhPzGCdUkecu9iRxQJ+ZjGPYVWQupPcCr/DTwsWP+4FdkfdRpJgyMD5zNjF6O1ttoPaNEF7KpQsC784NfdVVOjN8RwqFWiUwRAl7lr7D5kzZrqlxw8HmQUCK9r1yuRU0XOuF03WXFG5jeHqPpIUTRqKN80cuMIlj79lXuHWZV'+
			'8RquqvKN3dVpwwjfOteodBdZJQd4Y/4n4AF8X3V9Qvdn2kGT3UX64LTYSeeu9BR5o2MY3hJ5Xo4SuZ3cPmVOMIeDNQQm8PftUzUws0brWQdNl9CTjOtnsNJLFXb+pgQ7nyIc3o7JErPQQeANh+WzE96ag8aDcXyN1leBF8omxAywn9CXsyD5pcUQZOEwZ5x/B3B/2YSYAS4DvxsW+g1/qauKrERajs2rBNkKETPAJPGObg94lPAmbyvxBKE/UIYTwMnSGcbkc64gyVxRmlJXp0QWvVS5JOnGGA/PYkck/SBpbZ35sViG3cLxjqTv12X7RdJ7FuUlXz9gL/AMcA/hru7T9b/bAXuA5wiyLQGfEXsiu46tuBfY1tjx/zO0a4C2BWgbuwZoW4C2seMN8B858FZlyY5rUgAAAABJRU5ErkJggg==';
		els.setAttribute('src',hs);
		els.ggNormalSrc=hs;
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els.className='ggskin ggskin_image';
		els['ondragstart']=function() { return false; };
		player.checkLoaded.push(els);
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Image 6_2";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_image ";
		el.ggType='image';
		hs ='';
		hs+='height : 26px;';
		hs+='position : absolute;';
		hs+='right : 10px;';
		hs+='top : 10px;';
		hs+='visibility : inherit;';
		hs+='width : 26px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._image_6_2.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._image_6_2.onclick=function (e) {
			player.setVariableValue('vis_localizacao', false);
		}
		me._image_6_2.ggUpdatePosition=function (useTransition) {
		}
		me._backlocalizacao_1.appendChild(me._image_6_2);
		el=me._text_1_1=document.createElement('div');
		els=me._text_1_1__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="Text 1_1";
		el.ggDx=0;
		el.ggDy=25;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='background : #ffffff;';
		hs+='border : 1px solid #000000;';
		hs+='color : #000000;';
		hs+='cursor : default;';
		hs+='height : 85%;';
		hs+='left : calc(50% - ((90% + 2px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((85% + 2px) / 2) + 25px);';
		hs+='visibility : inherit;';
		hs+='width : 90%;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='cursor: default;';
		hs+='width: 100%;';
		hs+='height: 100%;';
		hs+='text-align: center;';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		hs+='overflow-y: auto;';
		els.setAttribute('style',hs);
		me._text_1_1.ggUpdateText=function() {
			var params = [];
			var hs = player._("<iframe src=\"https:\/\/www.google.com\/maps\/embed?pb=!1m14!1m8!1m3!1d15940.031059289026!2d-60.7451083!3d2.813859!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8d9305ed45668e35%3A0x2b11a6c1a0ab3258!2sAcademia%20Life%20Power%20-%20Pintol%C3%A2ndia!5e0!3m2!1spt-BR!2sbr!4v1711942476782!5m2!1spt-BR!2sbr\" style=\"border:0px #ffffff none;\" name=\"myiFrame\" scrolling=\"no\" frameborder=\"0\" marginheight=\"0px\" marginwidth=\"0px\" height=\"100%\" width=\"100%\" allowfullscreen><\/iframe>", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._text_1_1.ggUpdateText();
		el.appendChild(els);
		me._text_1_1.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._text_1_1.ggUpdatePosition=function (useTransition) {
		}
		me._backlocalizacao_1.appendChild(me._text_1_1);
		me._localizacaomobile.appendChild(me._backlocalizacao_1);
		me.divSkin.appendChild(me._localizacaomobile);
		el=me._logo_mobile_mini=document.createElement('div');
		el.ggId="LOGO_MOBILE_MINI";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=false;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #000000;';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 10px;';
		hs+='cursor : default;';
		hs+='height : 82px;';
		hs+='left : 8px;';
		hs+='opacity : 0;';
		hs+='position : absolute;';
		hs+='top : 8px;';
		hs+='visibility : hidden;';
		hs+='width : 140px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._logo_mobile_mini.ggIsActive=function() {
			return false;
		}
		el.ggElementNodeId=function() {
			return player.getCurrentNode();
		}
		me._logo_mobile_mini.logicBlock_visible = function() {
			var newLogicStateVisible;
			if (
				((player.getViewerSize().width < 600))
			)
			{
				newLogicStateVisible = 0;
			}
			else {
				newLogicStateVisible = -1;
			}
			if (me._logo_mobile_mini.ggCurrentLogicStateVisible != newLogicStateVisible) {
				me._logo_mobile_mini.ggCurrentLogicStateVisible = newLogicStateVisible;
				me._logo_mobile_mini.style.transition='opacity 1000ms ease 4000ms';
				if (me._logo_mobile_mini.ggCurrentLogicStateVisible == 0) {
					me._logo_mobile_mini.style.visibility=(Number(me._logo_mobile_mini.style.opacity)>0||!me._logo_mobile_mini.style.opacity)?'inherit':'hidden';
					me._logo_mobile_mini.ggVisible=true;
				}
				else {
					me._logo_mobile_mini.style.visibility="hidden";
					me._logo_mobile_mini.ggVisible=false;
				}
			}
		}
		me._logo_mobile_mini.logicBlock_visible();
		me._logo_mobile_mini.logicBlock_alpha = function() {
			var newLogicStateAlpha;
			if (
				((player.getVariableValue('vis_inicial') == true))
			)
			{
				newLogicStateAlpha = 0;
			}
			else {
				newLogicStateAlpha = -1;
			}
			if (me._logo_mobile_mini.ggCurrentLogicStateAlpha != newLogicStateAlpha) {
				me._logo_mobile_mini.ggCurrentLogicStateAlpha = newLogicStateAlpha;
				me._logo_mobile_mini.style.transition='opacity 1000ms ease 4000ms';
				if (me._logo_mobile_mini.ggCurrentLogicStateAlpha == 0) {
					me._logo_mobile_mini.style.visibility=me._logo_mobile_mini.ggVisible?'inherit':'hidden';
					me._logo_mobile_mini.style.opacity=1;
				}
				else {
					setTimeout(function() { if (me._logo_mobile_mini.style.opacity == 0.0) { me._logo_mobile_mini.style.visibility="hidden"; } }, 5005);
					me._logo_mobile_mini.style.opacity=0;
				}
			}
		}
		me._logo_mobile_mini.logicBlock_alpha();
		me._logo_mobile_mini.ggUpdatePosition=function (useTransition) {
		}
		el=me._img_mobile_1=document.createElement('div');
		els=me._img_mobile_1__img=document.createElement('img');
		els.className='ggskin ggskin_img_mobile_1';
		hs=basePath + 'images/img_mobile_1.png';
		els.setAttribute('src',hs);
		els.ggNormalSrc=hs;
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els.className='ggskin ggskin_image';
		els['ondragstart']=function() { return false; };
		player.checkLoaded.push(els);
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="IMG_MOBILE_1";
		el.ggDx=3;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_image ";
		el.ggType='image';
		hs ='';
		hs+='height : 70px;';
		hs+='left : calc(50% - ((100px + 0px) / 2) + 3px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((70px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 100px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._img_mobile_1.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._img_mobile_1.ggUpdatePosition=function (useTransition) {
		}
		me._logo_mobile_mini.appendChild(me._img_mobile_1);
		me.divSkin.appendChild(me._logo_mobile_mini);
		el=me._icon_menu_mobile=document.createElement('div');
		els=me._icon_menu_mobile__img=document.createElement('img');
		els.className='ggskin ggskin_icon_menu_mobile';
		hs='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAACXBIWXMAAAOxAAADsQH1g+1JAAAFJGlUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4gPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iQWRvYmUgWE1QIENvcmUgOS4xLWMwMDIgNzkuZGJhM2RhMywgMjAyMy8xMi8xMy0wNTowNjo0OSAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YW'+
			'JvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczpkYz0iaHR0cDovL3B1cmwub3JnL2RjL2VsZW1lbnRzLzEuMS8iIHhtbG5zOnBob3Rvc2hvcD0iaHR0cDovL25zLmFkb2JlLmNvbS9waG90b3Nob3AvMS4wLyIgeG1sbnM6eG1wTU09Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9tbS8iIHhtbG5zOnN0RXZ0PSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvc1R5cGUvUmVzb3VyY2VFdmVudCMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIDI1LjcgKDIwMjQwMzIxLm0uMjU1NSBlNjBhNjczKSAgKFdpbmRvd3MpIiB4bXA6Q3Jl'+
			'YXRlRGF0ZT0iMjAyNC0wMy0yOFQxMjoyNzo1Mi0wMzowMCIgeG1wOk1vZGlmeURhdGU9IjIwMjQtMDMtMjhUMTI6Mjg6NTMtMDM6MDAiIHhtcDpNZXRhZGF0YURhdGU9IjIwMjQtMDMtMjhUMTI6Mjg6NTMtMDM6MDAiIGRjOmZvcm1hdD0iaW1hZ2UvcG5nIiBwaG90b3Nob3A6Q29sb3JNb2RlPSIzIiB4bXBNTTpJbnN0YW5jZUlEPSJ4bXAuaWlkOjYzNmEzMjUwLTFlOTgtMzU0ZS05YzkyLWY4MmU3NjIzNzVkYyIgeG1wTU06RG9jdW1lbnRJRD0ieG1wLmRpZDo2MzZhMzI1MC0xZTk4LTM1NGUtOWM5Mi1mODJlNzYyMzc1ZGMiIHhtcE1NOk9yaWdpbmFsRG9jdW1lbnRJRD0ieG1wLmRpZDo2MzZhMz'+
			'I1MC0xZTk4LTM1NGUtOWM5Mi1mODJlNzYyMzc1ZGMiPiA8eG1wTU06SGlzdG9yeT4gPHJkZjpTZXE+IDxyZGY6bGkgc3RFdnQ6YWN0aW9uPSJjcmVhdGVkIiBzdEV2dDppbnN0YW5jZUlEPSJ4bXAuaWlkOjYzNmEzMjUwLTFlOTgtMzU0ZS05YzkyLWY4MmU3NjIzNzVkYyIgc3RFdnQ6d2hlbj0iMjAyNC0wMy0yOFQxMjoyNzo1Mi0wMzowMCIgc3RFdnQ6c29mdHdhcmVBZ2VudD0iQWRvYmUgUGhvdG9zaG9wIDI1LjcgKDIwMjQwMzIxLm0uMjU1NSBlNjBhNjczKSAgKFdpbmRvd3MpIi8+IDwvcmRmOlNlcT4gPC94bXBNTTpIaXN0b3J5PiA8L3JkZjpEZXNjcmlwdGlvbj4gPC9yZGY6UkRGPiA8L3g6'+
			'eG1wbWV0YT4gPD94cGFja2V0IGVuZD0iciI/Pmd2MrUAAAOfSURBVHic7dy7axRxFIbhdxOFgBottPISrCTe0UbETtHGUgVLGyX4B6TVWuxEBAsFOxWDop1iIYhBRBAhahrZ4A0LhQ2GKOxaTCeD7Jlk5jc73/dAugwemJdxZzZzWr1eD9M1lHoAS8sBiHMA4hyAOAcgzgGIcwDiHIA4ByDOAYhzAOIcgDgHIM4BiHMA4hyAOAcgzgGIcwDiHIC4FQWPWw+cBvYBq5ZvnMb4A7SBu8CrxLP8V6vAXwWfAq4Do8s/TiPdACaAxdSD5IkGcAx4BAyXM05j3QTOpB4iTySAFjADbCtvnEY7AEynHuJfkQ+Bu/HJX4oTqQfIEwlgrLQpNGxNPUCeSAA/yxpCxI/UA+SJBPAS6JQ1iIAnqQfIEwlgAbhU1iAN95bsmUDtRG'+
			'8Dh4FbZA+BrD8fgaPAbOI5chV5ENQiC+AssB9YvdxDNcBvshN/B7hMTf//h2IBWIP4yyBxDkCcAxDnAMQ5AHEOQJwDEOcAxDkAcQ5AnAMQ5wDEOQBxDkCcAxDnAMQ5AHEOQJwDEOcAxDkAcQ5AnAMQ5wDEOQBxRZdEQfa++zheEpXaPPAa+Frk4CIB7AKuAQeL/INWii7wADgPfI4cGH03cDvwHFgbOcgqM0e2i6jvCKKfAa7ik19nm4ErkQMiV4Axsleerd66wEb6/EwQuQLsLDSOVW0I2BP55X55kcDg6PtcRQJ4W2AQq14XeNPvL0cCaANPw+NY1aYIPBOI3gaOk90GrovNZBVpk90Gfun3gOht4AxwCHgWPM7K1QXuETz5sLQlUVuAHXhLWGodskfB34oc7C1h4vxtoDgHIM4BiHMA4hyAOAcgzgGIcwDiHIA4'+
			'ByDOAYhzAOIcgDgHIM4BiHMA4hyAOAcgzgGIcwDiHIA4ByDOAYhzAOIcgLgiAawkW0Y0TbahqjfgP/PAC2CCpW1NG0jRV8NGgIfA4XLGSe4xcBxYTD1IVaJXgIs09+QDHAEupB6iSpErwAjwnea/DdwBNiByFYhcAfbS/JMPsIbAkqVBFwlgtLQp6kdmF2IkgLnSpqifduoBqhIJ4B0wW9YgNfIe+JB6iKpE9wROljVIjUwitBMxehs4RfbAZKGEWVL7BZwD7qcepEpFdwRtAk6SrY4f9DuDDtkSzNvAp8SzVM5LosT5yyBxDkCcAxDnAMQ5AHEOQJwDEOcAxDkAcQ5AnAMQ5wDEOQBxDkCcAxDnAMQ5AHEOQJwDEOcAxP0FlvK5sZt+H94AAAAASUVORK5CYII=';
		els.setAttribute('src',hs);
		els.ggNormalSrc=hs;
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els.className='ggskin ggskin_image';
		els['ondragstart']=function() { return false; };
		player.checkLoaded.push(els);
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="ICON_MENU_MOBILE";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=false;
		el.className="ggskin ggskin_image ";
		el.ggType='image';
		hs ='';
		hs+='cursor : pointer;';
		hs+='height : 30px;';
		hs+='left : 153px;';
		hs+='opacity : 0;';
		hs+='position : absolute;';
		hs+='top : 38px;';
		hs+='visibility : hidden;';
		hs+='width : 30px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._icon_menu_mobile.ggIsActive=function() {
			return false;
		}
		el.ggElementNodeId=function() {
			return player.getCurrentNode();
		}
		me._icon_menu_mobile.logicBlock_visible = function() {
			var newLogicStateVisible;
			if (
				((player.getViewerSize().width < 600))
			)
			{
				newLogicStateVisible = 0;
			}
			else {
				newLogicStateVisible = -1;
			}
			if (me._icon_menu_mobile.ggCurrentLogicStateVisible != newLogicStateVisible) {
				me._icon_menu_mobile.ggCurrentLogicStateVisible = newLogicStateVisible;
				me._icon_menu_mobile.style.transition='opacity 1000ms ease 4000ms';
				if (me._icon_menu_mobile.ggCurrentLogicStateVisible == 0) {
					me._icon_menu_mobile.style.visibility=(Number(me._icon_menu_mobile.style.opacity)>0||!me._icon_menu_mobile.style.opacity)?'inherit':'hidden';
					me._icon_menu_mobile.ggVisible=true;
				}
				else {
					me._icon_menu_mobile.style.visibility="hidden";
					me._icon_menu_mobile.ggVisible=false;
				}
			}
		}
		me._icon_menu_mobile.logicBlock_visible();
		me._icon_menu_mobile.logicBlock_alpha = function() {
			var newLogicStateAlpha;
			if (
				((player.getVariableValue('vis_inicial') == true))
			)
			{
				newLogicStateAlpha = 0;
			}
			else {
				newLogicStateAlpha = -1;
			}
			if (me._icon_menu_mobile.ggCurrentLogicStateAlpha != newLogicStateAlpha) {
				me._icon_menu_mobile.ggCurrentLogicStateAlpha = newLogicStateAlpha;
				me._icon_menu_mobile.style.transition='opacity 1000ms ease 4000ms';
				if (me._icon_menu_mobile.ggCurrentLogicStateAlpha == 0) {
					me._icon_menu_mobile.style.visibility=me._icon_menu_mobile.ggVisible?'inherit':'hidden';
					me._icon_menu_mobile.style.opacity=1;
				}
				else {
					setTimeout(function() { if (me._icon_menu_mobile.style.opacity == 0.0) { me._icon_menu_mobile.style.visibility="hidden"; } }, 5005);
					me._icon_menu_mobile.style.opacity=0;
				}
			}
		}
		me._icon_menu_mobile.logicBlock_alpha();
		me._icon_menu_mobile.onclick=function (e) {
			player.setVariableValue('vis_menumobile', true);
			if (player.transitionsDisabled) {
				me._icon_menu_mobile.style.transition='none';
			} else {
				me._icon_menu_mobile.style.transition='all 300ms ease 0ms';
			}
			me._icon_menu_mobile.style.opacity='0';
			me._icon_menu_mobile.style.visibility='hidden';
			if (player.transitionsDisabled) {
				me._logo_mobile_mini.style.transition='none';
			} else {
				me._logo_mobile_mini.style.transition='all 300ms ease 0ms';
			}
			me._logo_mobile_mini.style.opacity='0';
			me._logo_mobile_mini.style.visibility='hidden';
			player.setVariableValue('vis_localizacao', false);
		}
		me._icon_menu_mobile.ggUpdatePosition=function (useTransition) {
		}
		me.divSkin.appendChild(me._icon_menu_mobile);
		me._timeranimation.logicBlock_visible();
		me._timeranimation.logicBlock_alpha();
		me._img_mobile_2.logicBlock_scaling();
		me._ativar_musica.logicBlock_alpha();
		el = me._css;
		;
		me._barra_superiorhibrido.logicBlock_alpha();
		me._button_image_normalscreen.logicBlock_size();
		me._button_image_normalscreen.logicBlock_visible();
		me._button_image_fullscreen.logicBlock_size();
		me._button_image_fullscreen.logicBlock_visible();
		me._unmute.logicBlock_size();
		me._mute.logicBlock_size();
		me._menu_desk.logicBlock_visible();
		me._menu_desk.logicBlock_alpha();
		me._menu_botoes_desk.logicBlock_visible();
		me._menu_botoes_desk.logicBlock_alpha();
		me._barra_inferior_hibrido.logicBlock_size();
		me._barra_inferior_hibrido.logicBlock_alpha();
		me._bt_redessociais_hibrido.logicBlock_position();
		me._bt_redessociais_hibrido.logicBlock_alpha();
		me._icwhats.logicBlock_position();
		me._icwhats.logicBlock_backgroundcolor();
		me._icinsta.logicBlock_position();
		me._icinsta.logicBlock_backgroundcolor();
		me._icface.logicBlock_position();
		me._icface.logicBlock_backgroundcolor();
		me._localizacaodesk.logicBlock_scaling();
		me._localizacaodesk.logicBlock_visible();
		me._localizacaodesk.logicBlock_alpha();
		me._timer_1.logicBlock_visible();
		me._menu_mobile.logicBlock_position();
		me._menu_mobile.logicBlock_visible();
		me._menu_mobile.logicBlock_alpha();
		me._localizacaomobile.logicBlock_visible();
		me._localizacaomobile.logicBlock_alpha();
		me._logo_mobile_mini.logicBlock_visible();
		me._logo_mobile_mini.logicBlock_alpha();
		me._icon_menu_mobile.logicBlock_visible();
		me._icon_menu_mobile.logicBlock_alpha();
		player.addListener('activehotspotchanged', function(event) {
			if (hotspotTemplates.hasOwnProperty('ht_node')) {
				for(var i = 0; i < hotspotTemplates['ht_node'].length; i++) {
					hotspotTemplates['ht_node'][i].ggEvent_activehotspotchanged();
				}
			}
		});
		player.addListener('changenode', function(event) {
			if (hotspotTemplates.hasOwnProperty('ht_node')) {
				for(var i = 0; i < hotspotTemplates['ht_node'].length; i++) {
					hotspotTemplates['ht_node'][i].ggEvent_changenode();
				}
			}
			me._timeranimation.logicBlock_visible();
			me._ativar_musica.logicBlock_alpha();
			me._barra_superiorhibrido.logicBlock_alpha();
			me._menu_desk.logicBlock_alpha();
			me._menu_botoes_desk.logicBlock_alpha();
			me._cloner_1.ggUpdateConditionNodeChange();
			me._barra_inferior_hibrido.logicBlock_alpha();
			me._bt_redessociais_hibrido.logicBlock_alpha();
			me._localizacaodesk.logicBlock_scaling();
			me._localizacaodesk.logicBlock_alpha();
			me._timer_1.logicBlock_visible();
			me._menu_mobile.logicBlock_position();
			me._menu_mobile.logicBlock_alpha();
			me._cloner_1_1.ggUpdateConditionNodeChange();
			me._localizacaomobile.logicBlock_alpha();
			me._logo_mobile_mini.logicBlock_alpha();
			me._icon_menu_mobile.logicBlock_alpha();
		});
		player.addListener('changevisitednodes', function(event) {
			if (hotspotTemplates.hasOwnProperty('ht_node')) {
				for(var i = 0; i < hotspotTemplates['ht_node'].length; i++) {
					hotspotTemplates['ht_node'][i].ggEvent_changevisitednodes();
				}
			}
		});
		player.addListener('configloaded', function(event) {
			if (hotspotTemplates.hasOwnProperty('ht_node')) {
				for(var i = 0; i < hotspotTemplates['ht_node'].length; i++) {
					hotspotTemplates['ht_node'][i].ggEvent_configloaded();
				}
			}
			me._timeranimation.ggTimestamp=skin.ggCurrentTime;
			me._timeranimation.ggTimeout=2000;
			player.setProjection(9);
			player.setPanTiltFov(180,-90,330);
			me._ativar_musica.logicBlock_alpha();
			me._barra_superiorhibrido.logicBlock_alpha();
			me._menu_desk.logicBlock_alpha();
			me._menu_botoes_desk.logicBlock_alpha();
			me._scrollarea_1.ggUpdatePosition();
			me._barra_inferior_hibrido.logicBlock_alpha();
			me._bt_redessociais_hibrido.logicBlock_alpha();
			me._localizacaodesk.logicBlock_scaling();
			me._localizacaodesk.logicBlock_alpha();
			me._menu_mobile.logicBlock_position();
			me._menu_mobile.logicBlock_alpha();
			me._scrollarea_1_1.ggUpdatePosition();
			me._localizacaomobile.logicBlock_alpha();
			me._logo_mobile_mini.logicBlock_alpha();
			me._icon_menu_mobile.logicBlock_alpha();
		});
		player.addListener('fullscreenenter', function(event) {
			me._button_image_normalscreen.logicBlock_visible();
			me._button_image_fullscreen.logicBlock_visible();
		});
		player.addListener('fullscreenexit', function(event) {
			me._button_image_normalscreen.logicBlock_visible();
			me._button_image_fullscreen.logicBlock_visible();
		});
		player.addListener('projectionchanged', function(event) {
			me._timeranimation.logicBlock_alpha();
		});
		player.addListener('sizechanged', function(event) {
			if (hotspotTemplates.hasOwnProperty('ht_node')) {
				for(var i = 0; i < hotspotTemplates['ht_node'].length; i++) {
					hotspotTemplates['ht_node'][i].ggEvent_sizechanged();
				}
			}
			me._variable_resp_phone.logicBlock();
			me._img_mobile_2.logicBlock_scaling();
			me._button_image_normalscreen.logicBlock_size();
			me._button_image_fullscreen.logicBlock_size();
			me._unmute.logicBlock_size();
			me._mute.logicBlock_size();
			me._menu_desk.logicBlock_visible();
			me._menu_botoes_desk.logicBlock_visible();
			me._barra_inferior_hibrido.logicBlock_size();
			me._bt_redessociais_hibrido.logicBlock_position();
			me._localizacaodesk.logicBlock_visible();
			me._menu_mobile.logicBlock_visible();
			me._localizacaomobile.logicBlock_visible();
			me._logo_mobile_mini.logicBlock_visible();
			me._icon_menu_mobile.logicBlock_visible();
		});
		player.addListener('tilesrequested', function(event) {
			player.setVariableValue('vis_loader', false);
		});
		player.addListener('varchanged_vis_inicial', function(event) {
			me._ativar_musica.logicBlock_alpha();
			me._barra_superiorhibrido.logicBlock_alpha();
			me._menu_desk.logicBlock_alpha();
			me._menu_botoes_desk.logicBlock_alpha();
			me._barra_inferior_hibrido.logicBlock_alpha();
			me._bt_redessociais_hibrido.logicBlock_alpha();
			me._logo_mobile_mini.logicBlock_alpha();
			me._icon_menu_mobile.logicBlock_alpha();
		});
		player.addListener('varchanged_vis_localizacao', function(event) {
			me._localizacaodesk.logicBlock_scaling();
			me._localizacaodesk.logicBlock_alpha();
			me._localizacaomobile.logicBlock_alpha();
		});
		player.addListener('varchanged_vis_menumobile', function(event) {
			me._menu_mobile.logicBlock_position();
			me._menu_mobile.logicBlock_alpha();
		});
		player.addListener('viewerinit', function(event) {
			me._cloner_1.ggUpdate();
			me._cloner_1_1.ggUpdate();
		});
	};
	function SkinCloner_cloner_1_1_Class(nodeId, parentScope, ggParent, parameter) {
		var me=this;
		var hs='';
		me.parentScope=parentScope;
		me.ggParent=ggParent;
		me.findElements=skin.findElements;
		me.ggIndex=parameter.index;
		me.ggNodeId=nodeId;
		me.ggTitle=parameter.title;
		me.ggUserdata=skin.player.getNodeUserdata(me.ggNodeId);
		me.ggUserdata.nodeid=me.ggNodeId;
		me.elementMouseDown={};
		me.elementMouseOver={};
			me.__div=document.createElement('div');
			me.__div.setAttribute('style','visibility: inherit; overflow: visible;');
			me.__div.style.position='absolute';
			me.__div.style.left=parameter.left;
			me.__div.style.top=parameter.top;
			me.__div.style.width='';
			me.__div.style.height='';
			me.__div.style.width=parameter.width;
			me.__div.style.height=parameter.height;
			me.__div.ggIsActive = function() {
				return player.getCurrentNode()==me.ggNodeId;
			}
			me.__div.ggElementNodeId=function() {
				return me.ggNodeId;
			}
		el=me._btmenu=document.createElement('div');
		el.isDragging = function() {
			let scrollerParent = me._btmenu;
			while ((scrollerParent = scrollerParent.parentNode) != null) {
				if (scrollerParent.hasOwnProperty('ggIsDragging') && scrollerParent.ggIsDragging == true) return true;
			}
			return false;
		}
		el.ggId="BT-MENU";
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #0d0d0d;';
		hs+='border-color : #ffffff;';
		hs+='border-style : solid;';
		hs+='border-width : 0px 0px 1px 0px;';
		hs+='cursor : pointer;';
		hs+='height : 35px;';
		hs+='left : 0px;';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((35px + 1px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 100%;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._btmenu.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._btmenu.logicBlock_backgroundcolor = function() {
			var newLogicStateBackgroundColor;
			if (
				((me.elementMouseOver['btmenu'] == true))
			)
			{
				newLogicStateBackgroundColor = 0;
			}
			else {
				newLogicStateBackgroundColor = -1;
			}
			if (me._btmenu.ggCurrentLogicStateBackgroundColor != newLogicStateBackgroundColor) {
				me._btmenu.ggCurrentLogicStateBackgroundColor = newLogicStateBackgroundColor;
				me._btmenu.style.transition='background-color 200ms ease 0ms';
				if (me._btmenu.ggCurrentLogicStateBackgroundColor == 0) {
					me._btmenu.style.backgroundColor="rgba(112,41,0,1)";
				}
				else {
					me._btmenu.style.backgroundColor="rgba(13,13,13,1)";
				}
			}
		}
		me._btmenu.logicBlock_backgroundcolor();
		me._btmenu.onclick=function (e) {
			if (me._btmenu.isDragging()) return;
			player.openNext("{"+me.ggNodeId+"}","");
			player.setVariableValue('vis_loader', true);
			player.setVariableValue('vis_menumobile', false);
			if (player.transitionsDisabled) {
				skin._icon_menu_mobile.style.transition='none';
			} else {
				skin._icon_menu_mobile.style.transition='all 500ms ease 0ms';
			}
			skin._icon_menu_mobile.style.opacity='1';
			skin._icon_menu_mobile.style.visibility=skin._icon_menu_mobile.ggVisible?'inherit':'hidden';
			if (player.transitionsDisabled) {
				skin._logo_mobile_mini.style.transition='none';
			} else {
				skin._logo_mobile_mini.style.transition='all 500ms ease 0ms';
			}
			skin._logo_mobile_mini.style.opacity='1';
			skin._logo_mobile_mini.style.visibility=skin._logo_mobile_mini.ggVisible?'inherit':'hidden';
		}
		me._btmenu.onmouseover=function (e) {
			me.elementMouseOver['btmenu']=true;
			me._txttitulo.logicBlock_position();
			me._btmenu.logicBlock_backgroundcolor();
		}
		me._btmenu.onmouseout=function (e) {
			me.elementMouseOver['btmenu']=false;
			me._txttitulo.logicBlock_position();
			me._btmenu.logicBlock_backgroundcolor();
		}
		me._btmenu.ggUpdatePosition=function (useTransition) {
		}
		el=me._txttitulo=document.createElement('div');
		el.isDragging = function() {
			let scrollerParent = me._txttitulo;
			while ((scrollerParent = scrollerParent.parentNode) != null) {
				if (scrollerParent.hasOwnProperty('ggIsDragging') && scrollerParent.ggIsDragging == true) return true;
			}
			return false;
		}
		els=me._txttitulo__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="TXT-TITULO";
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'translate(0px, -50%) ' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text bt_menu";
		el.ggType='text';
		hs ='';
		hs+='color : rgba(255,255,255,1);';
		hs+='cursor : pointer;';
		hs+='height : auto;';
		hs+='left : 20px;';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((0px + 0px) / 2) + 0px);';
		hs+='transform : translate(0px, -50%);;';
		hs+='visibility : inherit;';
		hs+='width : auto;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: auto;';
		hs+='height: auto;';
		hs+='border : 0px solid #000000;';
		hs+='font-size: 12px;';
		hs+='font-weight: inherit;';
		hs+='text-align: left;';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		hs+='overflow-y: auto;';
		els.setAttribute('style',hs);
		me._txttitulo.ggUpdateText=function() {
			var params = [];
			params.push(String(player._(me.ggUserdata.title)));
			var hs = player._("%1", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._txttitulo.ggUpdateText();
		player.addListener('changenode', function() {
			me._txttitulo.ggUpdateText();
		});
		el.appendChild(els);
		me._txttitulo.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._txttitulo.logicBlock_position = function() {
			var newLogicStatePosition;
			if (
				((me.elementMouseOver['btmenu'] == true))
			)
			{
				newLogicStatePosition = 0;
			}
			else {
				newLogicStatePosition = -1;
			}
			if (me._txttitulo.ggCurrentLogicStatePosition != newLogicStatePosition) {
				me._txttitulo.ggCurrentLogicStatePosition = newLogicStatePosition;
				me._txttitulo.style.transition='left 300ms ease 0ms, top 300ms ease 0ms';
				if (me._txttitulo.ggCurrentLogicStatePosition == 0) {
					me._txttitulo.style.left='34px';
					me._txttitulo.style.top = 'calc(50% - (0px / 2))';
				}
				else {
					me._txttitulo.style.left='20px';
					me._txttitulo.style.top='calc(50% - ((0px + 0px) / 2) + 0px)';
				}
			}
		}
		me._txttitulo.logicBlock_position();
		me._txttitulo.ggUpdatePosition=function (useTransition) {
		}
		me._btmenu.appendChild(me._txttitulo);
		me.__div.appendChild(me._btmenu);
		me._btmenu.logicBlock_backgroundcolor();
		me._txttitulo.logicBlock_position();
	};
	function SkinCloner_cloner_1_Class(nodeId, parentScope, ggParent, parameter) {
		var me=this;
		var hs='';
		me.parentScope=parentScope;
		me.ggParent=ggParent;
		me.findElements=skin.findElements;
		me.ggIndex=parameter.index;
		me.ggNodeId=nodeId;
		me.ggTitle=parameter.title;
		me.ggUserdata=skin.player.getNodeUserdata(me.ggNodeId);
		me.ggUserdata.nodeid=me.ggNodeId;
		me.elementMouseDown={};
		me.elementMouseOver={};
			me.__div=document.createElement('div');
			me.__div.setAttribute('style','visibility: inherit; overflow: visible;');
			me.__div.style.position='absolute';
			me.__div.style.left=parameter.left;
			me.__div.style.top=parameter.top;
			me.__div.style.width='';
			me.__div.style.height='';
			me.__div.style.width=parameter.width;
			me.__div.style.height=parameter.height;
			me.__div.ggIsActive = function() {
				return player.getCurrentNode()==me.ggNodeId;
			}
			me.__div.ggElementNodeId=function() {
				return me.ggNodeId;
			}
		el=me._btmenu0=document.createElement('div');
		el.isDragging = function() {
			let scrollerParent = me._btmenu0;
			while ((scrollerParent = scrollerParent.parentNode) != null) {
				if (scrollerParent.hasOwnProperty('ggIsDragging') && scrollerParent.ggIsDragging == true) return true;
			}
			return false;
		}
		el.ggId="BT-MENU";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #0d0d0d;';
		hs+='border-color : #ffffff;';
		hs+='border-style : solid;';
		hs+='border-width : 0px 0px 1px 0px;';
		hs+='cursor : pointer;';
		hs+='height : 35px;';
		hs+='left : 0px;';
		hs+='position : absolute;';
		hs+='top : 0px;';
		hs+='visibility : inherit;';
		hs+='width : 210px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._btmenu0.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._btmenu0.logicBlock_backgroundcolor = function() {
			var newLogicStateBackgroundColor;
			if (
				((me.elementMouseOver['btmenu0'] == true))
			)
			{
				newLogicStateBackgroundColor = 0;
			}
			else {
				newLogicStateBackgroundColor = -1;
			}
			if (me._btmenu0.ggCurrentLogicStateBackgroundColor != newLogicStateBackgroundColor) {
				me._btmenu0.ggCurrentLogicStateBackgroundColor = newLogicStateBackgroundColor;
				me._btmenu0.style.transition='background-color 200ms ease 0ms';
				if (me._btmenu0.ggCurrentLogicStateBackgroundColor == 0) {
					me._btmenu0.style.backgroundColor="rgba(112,41,0,1)";
				}
				else {
					me._btmenu0.style.backgroundColor="rgba(13,13,13,1)";
				}
			}
		}
		me._btmenu0.logicBlock_backgroundcolor();
		me._btmenu0.onclick=function (e) {
			if (me._btmenu0.isDragging()) return;
			player.openNext("{"+me.ggNodeId+"}","");
		}
		me._btmenu0.onmouseover=function (e) {
			me.elementMouseOver['btmenu0']=true;
			me._txttitulo0.logicBlock_position();
			me._btmenu0.logicBlock_backgroundcolor();
		}
		me._btmenu0.onmouseout=function (e) {
			me.elementMouseOver['btmenu0']=false;
			me._txttitulo0.logicBlock_position();
			me._btmenu0.logicBlock_backgroundcolor();
		}
		me._btmenu0.ggUpdatePosition=function (useTransition) {
		}
		el=me._txttitulo0=document.createElement('div');
		el.isDragging = function() {
			let scrollerParent = me._txttitulo0;
			while ((scrollerParent = scrollerParent.parentNode) != null) {
				if (scrollerParent.hasOwnProperty('ggIsDragging') && scrollerParent.ggIsDragging == true) return true;
			}
			return false;
		}
		els=me._txttitulo0__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="TXT-TITULO";
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'translate(0px, -50%) ' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text bt_menu";
		el.ggType='text';
		hs ='';
		hs+='color : rgba(255,255,255,1);';
		hs+='cursor : pointer;';
		hs+='height : auto;';
		hs+='left : 38px;';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((0px + 0px) / 2) + 0px);';
		hs+='transform : translate(0px, -50%);;';
		hs+='visibility : inherit;';
		hs+='width : auto;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: auto;';
		hs+='height: auto;';
		hs+='border : 0px solid #000000;';
		hs+='font-size: 12px;';
		hs+='font-weight: inherit;';
		hs+='text-align: left;';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		hs+='overflow-y: auto;';
		els.setAttribute('style',hs);
		me._txttitulo0.ggUpdateText=function() {
			var params = [];
			params.push(String(player._(me.ggUserdata.title)));
			var hs = player._("%1", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._txttitulo0.ggUpdateText();
		player.addListener('changenode', function() {
			me._txttitulo0.ggUpdateText();
		});
		el.appendChild(els);
		me._txttitulo0.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._txttitulo0.logicBlock_position = function() {
			var newLogicStatePosition;
			if (
				((me.elementMouseOver['btmenu0'] == true))
			)
			{
				newLogicStatePosition = 0;
			}
			else {
				newLogicStatePosition = -1;
			}
			if (me._txttitulo0.ggCurrentLogicStatePosition != newLogicStatePosition) {
				me._txttitulo0.ggCurrentLogicStatePosition = newLogicStatePosition;
				me._txttitulo0.style.transition='left 300ms ease 0ms, top 300ms ease 0ms';
				if (me._txttitulo0.ggCurrentLogicStatePosition == 0) {
					me._txttitulo0.style.left='34px';
					me._txttitulo0.style.top = 'calc(50% - (0px / 2))';
				}
				else {
					me._txttitulo0.style.left='38px';
					me._txttitulo0.style.top='calc(50% - ((0px + 0px) / 2) + 0px)';
				}
			}
		}
		me._txttitulo0.logicBlock_position();
		me._txttitulo0.ggUpdatePosition=function (useTransition) {
		}
		me._btmenu0.appendChild(me._txttitulo0);
		el=me._icone=document.createElement('div');
		el.isDragging = function() {
			let scrollerParent = me._icone;
			while ((scrollerParent = scrollerParent.parentNode) != null) {
				if (scrollerParent.hasOwnProperty('ggIsDragging') && scrollerParent.ggIsDragging == true) return true;
			}
			return false;
		}
		el.ggId="ICONE";
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #f26513;';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 3px;';
		hs+='cursor : pointer;';
		hs+='height : 14px;';
		hs+='left : 14px;';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((14px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 10px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._icone.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._icone.ggUpdatePosition=function (useTransition) {
		}
		me._btmenu0.appendChild(me._icone);
		me.__div.appendChild(me._btmenu0);
		me._btmenu0.logicBlock_backgroundcolor();
		me._txttitulo0.logicBlock_position();
	};
	function SkinHotspotClass_ht_node(parentScope,hotspot) {
		var me=this;
		var flag=false;
		var hs='';
		me.parentScope=parentScope;
		me.hotspot=hotspot;
		var nodeId=String(hotspot.url);
		nodeId=(nodeId.charAt(0)=='{')?nodeId.substr(1, nodeId.length - 2):''; // }
		me.ggUserdata=skin.player.getNodeUserdata(nodeId);
		me.elementMouseDown={};
		me.elementMouseOver={};
		me.findElements=function(id,regex) {
			return skin.findElements(id,regex);
		}
		el=me._ht_node=document.createElement('div');
		el.ggId="ht_node";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:0.8,sy:0.8,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_hotspot ";
		el.ggType='hotspot';
		hs ='';
		hs+='cursor : pointer;';
		hs+='height : 0px;';
		hs+='left : calc(50% - ((0px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((0px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 0px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		el.style.transform=parameterToTransform(el.ggParameter);
		me._ht_node.ggIsActive=function() {
			return player.getCurrentNode()==this.ggElementNodeId();
		}
		el.ggElementNodeId=function() {
			if (me.hotspot.url!='' && me.hotspot.url.charAt(0)=='{') { // }
				return me.hotspot.url.substr(1, me.hotspot.url.length - 2);
			} else {
				if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
					return this.parentNode.ggElementNodeId();
				} else {
					return player.getCurrentNode();
				}
			}
		}
		me._ht_node.logicBlock_scaling = function() {
			var newLogicStateScaling;
			if (
				((player.getViewerSize().width < 600))
			)
			{
				newLogicStateScaling = 0;
			}
			else {
				newLogicStateScaling = -1;
			}
			if (me._ht_node.ggCurrentLogicStateScaling != newLogicStateScaling) {
				me._ht_node.ggCurrentLogicStateScaling = newLogicStateScaling;
				me._ht_node.style.transition='transform 0s';
				if (me._ht_node.ggCurrentLogicStateScaling == 0) {
					me._ht_node.ggParameter.sx = 0.6;
					me._ht_node.ggParameter.sy = 0.6;
					me._ht_node.style.transform=parameterToTransform(me._ht_node.ggParameter);
					skin.updateSize(me._ht_node);
				}
				else {
					me._ht_node.ggParameter.sx = 0.8;
					me._ht_node.ggParameter.sy = 0.8;
					me._ht_node.style.transform=parameterToTransform(me._ht_node.ggParameter);
					skin.updateSize(me._ht_node);
				}
			}
		}
		me._ht_node.logicBlock_scaling();
		me._ht_node.onclick=function (e) {
			player.openNext(player._(me.hotspot.url),player._(me.hotspot.target));
			player.triggerEvent('hsproxyclick', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_node.ondblclick=function (e) {
			player.triggerEvent('hsproxydblclick', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_node.onmouseover=function (e) {
			player.setActiveHotspot(me.hotspot);
			me.elementMouseOver['ht_node']=true;
			player.triggerEvent('hsproxyover', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_node.onmouseout=function (e) {
			player.setActiveHotspot(null);
			me.elementMouseOver['ht_node']=false;
			player.triggerEvent('hsproxyout', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_node.ggUpdatePosition=function (useTransition) {
		}
		el=me._ht_node_visited=document.createElement('div');
		els=me._ht_node_visited__img=document.createElement('img');
		els.className='ggskin ggskin_svg';
		hs='data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0nMS4wJyBlbmNvZGluZz0ndXRmLTgnPz4KPCEtLSBHZW5lcmF0b3I6IEFkb2JlIElsbHVzdHJhdG9yIDE5LjEuMCwgU1ZHIEV4cG9ydCBQbHVnLUluIC4gU1ZHIFZlcnNpb246IDYuMDAgQnVpbGQgMCkgIC0tPgo8c3ZnIHhtbDpzcGFjZT0icHJlc2VydmUiIHZlcnNpb249IjEuMSIgeD0iMHB4IiBiYXNlUHJvZmlsZT0idGlueSIgaWQ9IkxheWVyXzEiIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB5PSIwcHgiIHZpZXdCb3g9Ii0yNDAgMzMyIDEzMCAxMzAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CiA8ZyBpZD0iTG'+
			'F5ZXJfMV8xXyI+CiAgPHBhdGggZmlsbD0iIzAwMDAwMCIgZD0iTS0xNzUsMzQxYy0zMSwwLTU2LjEsMjUuMS01Ni4xLDU2LjFjMCwzMSwyNS4xLDU2LjEsNTYuMSw1Ni4xczU2LjEtMjUuMSw1Ni4xLTU2LjEgICBDLTExOC45LDM2Ni4xLTE0NCwzNDEtMTc1LDM0MXogTS0xNjcuOSwzNjYuNmMwLjUtMC41LDEuNC0wLjUsMiwwbDEuMiwxLjJjMC41LDAuNSwwLjUsMS40LDAsMmwtMjUuMywyNS4zYy0wLjUsMC41LTEuNywxLjUtMiwxLjUgICBjLTAuMywwLjEtMC44LDAuMS0xLjEsMGMtMC4zLTAuMS0xLjQtMS0yLTEuNWwtNy44LTcuOGMtMC41LTAuNS0wLjUtMS40LDAtMmwxLjItMS4yYzAuNS0w'+
			'LjUsMS40LTAuNSwyLDBsNy4yLDcuMkwtMTY3LjksMzY2LjZ6ICAgIE0tMTU0LjksMzk0YzAuMy0wLjMsMC42LTAuNCwxLTAuNGMwLjQsMCwwLjcsMC4xLDEsMC40bDguNyw4LjV2MTEuNGMtNy42LTIuNy0xNi43LTQuMy0yNi4zLTQuN0wtMTU0LjksMzk0eiBNLTE1NC42LDM4MyAgIGMyLjMtMC40LDQuNCwwLjYsNC43LDIuM2MwLjMsMS43LTEuMywzLjQtMy41LDMuOWMtMi4zLDAuNC00LjQtMC42LTQuNy0yLjNDLTE1OC40LDM4NS4yLTE1Ni45LDM4My41LTE1NC42LDM4M3ogTS0xNzMsNDA5LjIgICBjLTAuNywwLTEuMywwLTIsMGMtMTEuMSwwLTIyLDEuNy0zMC44LDQuOHYtNi43YzguNS0xLj'+
			'QsMTkuNC0yLjMsMzAuOC0yLjNjMi4xLDAsNC4xLDAsNi4yLDAuMUwtMTczLDQwOS4yeiBNLTE2Nyw0MDMuNCAgIGMtMi42LTAuMS01LjMtMC4xLTgtMC4xYy01LjQsMC0xMC43LDAuMi0xNS43LDAuNWwxNC4yLTEzLjljMC45LTAuOSwyLjQtMC45LDMuMywwbDEwLDkuN0wtMTY3LDQwMy40eiBNLTEzNy45LDQyMCAgIGMwLDAuOC0wLjQsMS41LTEuMSwxLjljLTAuNywwLjQtMS41LDAuNS0yLjIsMC4xYy04LjctNC4yLTIxLTYuNi0zMy44LTYuNnMtMjUuMiwyLjQtMzMuOCw2LjZjLTAuMywwLjItMC42LDAuMi0xLDAuMiAgIGMtMC40LDAtMC44LTAuMS0xLjItMC4zYy0wLjctMC40LTEuMS0xLjEt'+
			'MS4xLTEuOXYtNDUuOGMwLTAuOCwwLjQtMS41LDEuMS0xLjljMC43LTAuNCwxLjUtMC41LDIuMi0wLjFjNywzLjQsMTYuNCw1LjYsMjYuNSw2LjMgICBsLTQuMSw0LjFjLTcuOC0wLjktMTUuMS0yLjYtMjEuMS01djM4LjljOC45LTMuNiwyMC42LTUuNiwzMi42LTUuNmMxMiwwLDIzLjYsMiwzMi42LDUuNnYtMzguOWMtOC45LDMuNi0yMC42LDUuNi0zMi42LDUuNiAgIGMtMC4yLDAtMC41LDAtMC43LDBsNC42LTQuNmMxMS40LTAuNCwyMi4yLTIuNywzMC02LjVjMC43LTAuMywxLjUtMC4zLDIuMiwwLjFjMC43LDAuNCwxLjEsMS4xLDEuMSwxLjlMLTEzNy45LDQyMEwtMTM3LjksNDIweiIvPgogPC'+
			'9nPgogPGcgaWQ9IkxheWVyXzIiPgogIDxnPgogICA8cGF0aCBmaWxsPSIjRkZGRkZGIiBkPSJNLTE3Ni41LDM4OS45bC0xNC4yLDEzLjljNS0wLjMsMTAuMy0wLjUsMTUuNy0wLjVjMi43LDAsNS4zLDAsOCwwLjFsMy44LTMuN2wtMTAtOS43ICAgIEMtMTc0LjEsMzg5LTE3NS42LDM4OS0xNzYuNSwzODkuOXoiLz4KICAgPHBhdGggZmlsbD0iI0ZGRkZGRiIgZD0iTS0yMDUuOCw0MDcuM3Y2LjdjOC44LTMuMSwxOS42LTQuOCwzMC44LTQuOGMwLjcsMCwxLjMsMCwyLDBsNC4yLTQuMWMtMi0wLjEtNC4xLTAuMS02LjItMC4xICAgIEMtMTg2LjMsNDA1LTE5Ny4zLDQwNS44LTIwNS44LDQwNy4zeiIv'+
			'PgogICA8cGF0aCBmaWxsPSIjRkZGRkZGIiBkPSJNLTE0NC4yLDQxMy45di0xMS40bC04LjctOC41Yy0wLjMtMC4zLTAuNi0wLjQtMS0wLjRjLTAuNCwwLTAuNywwLjEtMSwwLjRsLTE1LjYsMTUuMiAgICBDLTE2MC45LDQwOS42LTE1MS44LDQxMS4zLTE0NC4yLDQxMy45eiIvPgogICA8cGF0aCBmaWxsPSIjRkZGRkZGIiBkPSJNLTE1My40LDM4OS4yYzIuMy0wLjQsMy45LTIuMiwzLjUtMy45Yy0wLjMtMS43LTIuNC0yLjctNC43LTIuM2MtMi4zLDAuNC0zLjksMi4yLTMuNSwzLjkgICAgQy0xNTcuOCwzODguNi0xNTUuNywzODkuNi0xNTMuNCwzODkuMnoiLz4KICAgPHBhdGggZmlsbD0iI0ZGRk'+
			'ZGRiIgZD0iTS0xOTkuOCwzODQuMmMtMC41LTAuNS0xLjQtMC41LTIsMGwtMS4yLDEuMmMtMC41LDAuNS0wLjUsMS40LDAsMmw3LjgsNy44YzAuNSwwLjUsMS43LDEuNSwyLDEuNSAgICBjMC4zLDAuMSwwLjgsMC4xLDEuMSwwYzAuMy0wLjEsMS40LTEsMi0xLjVsMjUuMy0yNS4zYzAuNS0wLjUsMC41LTEuNCwwLTJsLTEuMi0xLjJjLTAuNS0wLjUtMS40LTAuNS0yLDBsLTI0LjcsMjQuNyAgICBMLTE5OS44LDM4NC4yeiIvPgogICA8cGF0aCBmaWxsPSIjRkZGRkZGIiBkPSJNLTEzOSwzNzIuM2MtMC43LTAuNC0xLjUtMC41LTIuMi0wLjFjLTcuOCwzLjgtMTguNiw2LjEtMzAsNi41bC00LjYsNC42'+
			'YzAuMiwwLDAuNSwwLDAuNywwICAgIGMxMiwwLDIzLjYtMiwzMi42LTUuNnYzOC45Yy04LjktMy42LTIwLjYtNS42LTMyLjYtNS42cy0yMy42LDItMzIuNiw1LjZ2LTM4LjljNiwyLjQsMTMuMyw0LjEsMjEuMSw1bDQuMS00LjEgICAgYy0xMC4xLTAuNy0xOS41LTIuOS0yNi41LTYuM2MtMC43LTAuMy0xLjUtMC4zLTIuMiwwLjFjLTAuNywwLjQtMS4xLDEuMS0xLjEsMS45VjQyMGMwLDAuOCwwLjQsMS41LDEuMSwxLjkgICAgYzAuNCwwLjIsMC44LDAuMywxLjIsMC4zYzAuMywwLDAuNy0wLjEsMS0wLjJjOC43LTQuMiwyMS02LjYsMzMuOC02LjZjMTIuOCwwLDI1LjIsMi40LDMzLjgsNi42YzAuNy'+
			'wwLjMsMS41LDAuMywyLjItMC4xICAgIGMwLjctMC40LDEuMS0xLjEsMS4xLTEuOXYtNDUuOEMtMTM3LjksMzczLjQtMTM4LjMsMzcyLjctMTM5LDM3Mi4zeiIvPgogIDwvZz4KIDwvZz4KPC9zdmc+Cg==';
		me._ht_node_visited__img.setAttribute('src',hs);
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els['ondragstart']=function() { return false; };
		el.appendChild(els);
		el.ggSubElement = els;
		elo=me._ht_node_visited__imgo=document.createElement('img');
		elo.className='ggskin ggskin_svg';
		hs='data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0nMS4wJyBlbmNvZGluZz0ndXRmLTgnPz4KPCEtLSBHZW5lcmF0b3I6IEFkb2JlIElsbHVzdHJhdG9yIDE5LjEuMCwgU1ZHIEV4cG9ydCBQbHVnLUluIC4gU1ZHIFZlcnNpb246IDYuMDAgQnVpbGQgMCkgIC0tPgo8c3ZnIHhtbDpzcGFjZT0icHJlc2VydmUiIHZlcnNpb249IjEuMSIgeD0iMHB4IiBiYXNlUHJvZmlsZT0idGlueSIgaWQ9IkxheWVyXzEiIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB5PSIwcHgiIHZpZXdCb3g9Ii0yNDAgMzMyIDEzMCAxMzAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CiA8ZyBpZD0iTG'+
			'F5ZXJfMV8xXyI+CiAgPHBhdGggZmlsbD0iIzAwMDAwMCIgZD0iTS0xNzUsMzM0LjdjLTM0LjQsMC02Mi40LDI3LjktNjIuNCw2Mi40YzAsMzQuNCwyNy45LDYyLjQsNjIuNCw2Mi40czYyLjQtMjcuOSw2Mi40LTYyLjQgICBDLTExMi42LDM2Mi43LTE0MC42LDMzNC43LTE3NSwzMzQuN3ogTS0xNjcuMSwzNjMuMmMwLjYtMC42LDEuNi0wLjYsMi4yLDBsMS4zLDEuM2MwLjYsMC42LDAuNiwxLjYsMCwyLjJsLTI4LjIsMjguMiAgIGMtMC42LDAuNi0xLjksMS42LTIuMiwxLjdjLTAuMywwLjEtMC45LDAuMS0xLjMsMGMtMC4zLTAuMS0xLjYtMS4xLTIuMi0xLjdsLTguNi04LjZjLTAuNi0wLjYtMC42'+
			'LTEuNiwwLTIuMmwxLjMtMS4zICAgYzAuNi0wLjYsMS42LTAuNiwyLjIsMGw4LDhMLTE2Ny4xLDM2My4yeiBNLTE1Mi43LDM5My43YzAuMy0wLjMsMC43LTAuNSwxLjEtMC41czAuOCwwLjIsMS4xLDAuNGw5LjYsOS40djEyLjcgICBjLTguNC0zLTE4LjYtNC44LTI5LjItNS4yTC0xNTIuNywzOTMuN3ogTS0xNTIuMywzODEuNWMyLjUtMC41LDQuOSwwLjYsNS4zLDIuNWMwLjQsMS45LTEuNCwzLjgtMy45LDQuM2MtMi41LDAuNS00LjktMC42LTUuMy0yLjUgICBDLTE1Ni42LDM4My45LTE1NC44LDM4Mi0xNTIuMywzODEuNXogTS0xNzIuOCw0MTAuNWMtMC43LDAtMS41LDAtMi4yLDBjLTEyLjQsMC'+
			'0yNC41LDEuOS0zNC4yLDUuM3YtNy40YzkuNC0xLjYsMjEuNi0yLjUsMzQuMi0yLjUgICBjMi4zLDAsNC42LDAsNi45LDAuMUwtMTcyLjgsNDEwLjV6IE0tMTY2LjIsNDA0LjFjLTIuOS0wLjEtNS45LTAuMi04LjgtMC4yYy02LDAtMTEuOCwwLjItMTcuNCwwLjZsMTUuOC0xNS40YzEtMSwyLjYtMSwzLjcsMCAgIGwxMS4xLDEwLjhMLTE2Ni4yLDQwNC4xeiBNLTEzMy44LDQyMi41YzAsMC45LTAuNCwxLjctMS4yLDIuMWMtMC43LDAuNS0xLjYsMC41LTIuNCwwLjFjLTkuNi00LjYtMjMuMy03LjMtMzcuNi03LjMgICBzLTI4LDIuNy0zNy42LDcuM2MtMC4zLDAuMi0wLjcsMC4yLTEuMSwwLjJjLTAu'+
			'NSwwLTAuOS0wLjEtMS4zLTAuNGMtMC43LTAuNS0xLjItMS4zLTEuMi0yLjF2LTUwLjljMC0wLjksMC40LTEuNywxLjItMi4xICAgYzAuNy0wLjUsMS42LTAuNSwyLjQtMC4xYzcuOCwzLjgsMTguMiw2LjIsMjkuNCw3bC00LjYsNC42Yy04LjYtMC45LTE2LjctMi44LTIzLjQtNS41djQzLjJjOS45LTQsMjIuOS02LjIsMzYuMi02LjIgICBzMjYuMywyLjIsMzYuMiw2LjJ2LTQzLjJjLTkuOSw0LTIyLjksNi4yLTM2LjIsNi4yYy0wLjMsMC0wLjUsMC0wLjgsMGw1LjEtNS4xYzEyLjctMC41LDI0LjctMywzMy4zLTcuMmMwLjgtMC40LDEuNy0wLjMsMi40LDAuMSAgIGMwLjcsMC41LDEuMiwxLjMsMS'+
			'4yLDIuMUwtMTMzLjgsNDIyLjVMLTEzMy44LDQyMi41eiIvPgogPC9nPgogPGcgaWQ9IkxheWVyXzIiPgogIDxnPgogICA8cGF0aCBmaWxsPSIjRkZGRkZGIiBkPSJNLTE3Ni42LDM4OS4xbC0xNS44LDE1LjRjNS42LTAuNCwxMS40LTAuNiwxNy40LTAuNmMzLDAsNS45LDAuMSw4LjgsMC4ybDQuMi00LjFsLTExLjEtMTAuOCAgICBDLTE3NCwzODguMS0xNzUuNiwzODguMS0xNzYuNiwzODkuMXoiLz4KICAgPHBhdGggZmlsbD0iI0ZGRkZGRiIgZD0iTS0yMDkuMiw0MDguNHY3LjRjOS43LTMuNCwyMS44LTUuMywzNC4yLTUuM2MwLjcsMCwxLjUsMCwyLjIsMGw0LjYtNC41Yy0yLjMtMC4xLTQuNi0w'+
			'LjEtNi45LTAuMSAgICBDLTE4Ny42LDQwNS45LTE5OS43LDQwNi44LTIwOS4yLDQwOC40eiIvPgogICA8cGF0aCBmaWxsPSIjRkZGRkZGIiBkPSJNLTE0MC44LDQxNS44di0xMi43bC05LjYtOS40Yy0wLjMtMC4zLTAuNy0wLjQtMS4xLTAuNGMtMC40LDAtMC44LDAuMi0xLjEsMC41bC0xNy4zLDE2LjkgICAgQy0xNTkuNCw0MTEtMTQ5LjIsNDEyLjktMTQwLjgsNDE1Ljh6Ii8+CiAgIDxwYXRoIGZpbGw9IiNGRkZGRkYiIGQ9Ik0tMTUxLDM4OC4zYzIuNS0wLjUsNC4zLTIuNCwzLjktNC4zYy0wLjQtMS45LTIuNy0zLTUuMy0yLjVjLTIuNSwwLjUtNC4zLDIuNC0zLjksNC4zICAgIEMtMTU1LjksMz'+
			'g3LjctMTUzLjUsMzg4LjgtMTUxLDM4OC4zeiIvPgogICA8cGF0aCBmaWxsPSIjRkZGRkZGIiBkPSJNLTIwMi42LDM4Mi43Yy0wLjYtMC42LTEuNi0wLjYtMi4yLDBsLTEuMywxLjNjLTAuNiwwLjYtMC42LDEuNiwwLDIuMmw4LjYsOC42YzAuNiwwLjYsMS45LDEuNiwyLjIsMS43ICAgIGMwLjMsMC4xLDAuOSwwLjEsMS4zLDBjMC4zLTAuMSwxLjYtMS4xLDIuMi0xLjdsMjguMi0yOC4yYzAuNi0wLjYsMC42LTEuNiwwLTIuMmwtMS4zLTEuM2MtMC42LTAuNi0xLjYtMC42LTIuMiwwbC0yNy41LDI3LjUgICAgTC0yMDIuNiwzODIuN3oiLz4KICAgPHBhdGggZmlsbD0iI0ZGRkZGRiIgZD0iTS0xMzUs'+
			'MzY5LjVjLTAuNy0wLjUtMS42LTAuNS0yLjQtMC4xYy04LjcsNC4yLTIwLjYsNi43LTMzLjMsNy4ybC01LjEsNS4xYzAuMywwLDAuNSwwLDAuOCwwICAgIGMxMy4zLDAsMjYuMy0yLjIsMzYuMi02LjJ2NDMuMmMtOS45LTQtMjIuOS02LjItMzYuMi02LjJzLTI2LjMsMi4yLTM2LjIsNi4ydi00My4yYzYuNywyLjcsMTQuOCw0LjYsMjMuNCw1LjVsNC42LTQuNiAgICBjLTExLjItMC44LTIxLjctMy4zLTI5LjQtN2MtMC44LTAuNC0xLjctMC4zLTIuNCwwLjFjLTAuNywwLjUtMS4yLDEuMy0xLjIsMi4xdjUwLjljMCwwLjksMC40LDEuNywxLjIsMi4xICAgIGMwLjQsMC4zLDAuOSwwLjQsMS4zLDAuNG'+
			'MwLjQsMCwwLjctMC4xLDEuMS0wLjJjOS42LTQuNiwyMy4zLTcuMywzNy42LTcuM2MxNC4zLDAsMjgsMi43LDM3LjYsNy4zYzAuOCwwLjQsMS43LDAuMywyLjQtMC4xICAgIHMxLjItMS4zLDEuMi0yLjF2LTUwLjlDLTEzMy44LDM3MC44LTEzNC4zLDM3MC0xMzUsMzY5LjV6Ii8+CiAgPC9nPgogPC9nPgo8L3N2Zz4K';
		me._ht_node_visited__imgo.setAttribute('src',hs);
		elo.setAttribute('style','position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;visibility:hidden;pointer-events:none;;');
		elo['ondragstart']=function() { return false; };
		el.appendChild(elo);
		el.ggSubElementOver = elo;
		el.ggId="ht_node_visited";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=false;
		el.className="ggskin ggskin_svg ";
		el.ggType='svg';
		hs ='';
		hs+='cursor : pointer;';
		hs+='height : 32px;';
		hs+='left : calc(50% - ((32px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((32px + 0px) / 2) + 0px);';
		hs+='visibility : hidden;';
		hs+='width : 32px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._ht_node_visited.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.ggNodeId;
		}
		me._ht_node_visited.logicBlock_visible = function() {
			var newLogicStateVisible;
			if (
				((player.nodeVisited(me._ht_node_visited.ggElementNodeId()) == true)) && 
				((me.hotspot.customimage == ""))
			)
			{
				newLogicStateVisible = 0;
			}
			else {
				newLogicStateVisible = -1;
			}
			if (me._ht_node_visited.ggCurrentLogicStateVisible != newLogicStateVisible) {
				me._ht_node_visited.ggCurrentLogicStateVisible = newLogicStateVisible;
				me._ht_node_visited.style.transition='';
				if (me._ht_node_visited.ggCurrentLogicStateVisible == 0) {
					me._ht_node_visited.style.visibility=(Number(me._ht_node_visited.style.opacity)>0||!me._ht_node_visited.style.opacity)?'inherit':'hidden';
					me._ht_node_visited.ggVisible=true;
				}
				else {
					me._ht_node_visited.style.visibility="hidden";
					me._ht_node_visited.ggVisible=false;
				}
			}
		}
		me._ht_node_visited.logicBlock_visible();
		me._ht_node_visited.onmouseover=function (e) {
			me._ht_node_visited__img.style.visibility='hidden';
			me._ht_node_visited__imgo.style.visibility='inherit';
			me.elementMouseOver['ht_node_visited']=true;
		}
		me._ht_node_visited.onmouseout=function (e) {
			me._ht_node_visited__img.style.visibility='inherit';
			me._ht_node_visited__imgo.style.visibility='hidden';
			me.elementMouseOver['ht_node_visited']=false;
		}
		me._ht_node_visited.ggUpdatePosition=function (useTransition) {
		}
		me._ht_node.appendChild(me._ht_node_visited);
		el=me._ht_node_image=document.createElement('div');
		els=me._ht_node_image__img=document.createElement('img');
		els.className='ggskin ggskin_svg';
		hs='data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0nMS4wJyBlbmNvZGluZz0ndXRmLTgnPz4KPCEtLSBHZW5lcmF0b3I6IEFkb2JlIElsbHVzdHJhdG9yIDE5LjEuMCwgU1ZHIEV4cG9ydCBQbHVnLUluIC4gU1ZHIFZlcnNpb246IDYuMDAgQnVpbGQgMCkgIC0tPgo8c3ZnIHhtbDpzcGFjZT0icHJlc2VydmUiIHZlcnNpb249IjEuMSIgeD0iMHB4IiBiYXNlUHJvZmlsZT0idGlueSIgaWQ9IkxheWVyXzEiIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB5PSIwcHgiIHZpZXdCb3g9Ii0yNDAgMzMyIDEzMCAxMzAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CiA8ZyBpZD0iTG'+
			'F5ZXJfMV8xXyI+CiAgPGc+CiAgIDxwYXRoIGZpbGw9IiMwMDAwMDAiIGQ9Ik0tMTc1LDM0MWMtMzEsMC01Ni4xLDI1LjEtNTYuMSw1Ni4xYzAsMzEsMjUuMSw1Ni4xLDU2LjEsNTYuMXM1Ni4xLTI1LjEsNTYuMS01Ni4xICAgIEMtMTE4LjksMzY2LjEtMTQ0LDM0MS0xNzUsMzQxeiBNLTEzNy45LDQyMGMwLDAuOC0wLjQsMS41LTEuMSwxLjljLTAuNywwLjQtMS41LDAuNS0yLjIsMC4xYy04LjctNC4yLTIxLTYuNi0zMy44LTYuNiAgICBjLTEyLjgsMC0yNS4yLDIuNC0zMy44LDYuNmMtMC4zLDAuMi0wLjYsMC4yLTEsMC4yYy0wLjQsMC0wLjgtMC4xLTEuMi0wLjNjLTAuNy0wLjQtMS4xLTEuMS0x'+
			'LjEtMS45di00NS44YzAtMC44LDAuNC0xLjUsMS4xLTEuOSAgICBjMC43LTAuNCwxLjUtMC41LDIuMi0wLjFjOC43LDQuMiwyMSw2LjYsMzMuOCw2LjZjMTIuOCwwLDI1LjItMi40LDMzLjgtNi42YzAuNy0wLjMsMS41LTAuMywyLjIsMC4xYzAuNywwLjQsMS4xLDEuMSwxLjEsMS45ICAgIEMtMTM3LjksMzc0LjItMTM3LjksNDIwLTEzNy45LDQyMHoiLz4KICAgPHBhdGggZmlsbD0iIzAwMDAwMCIgZD0iTS0yMDcuNiwzNzcuN3YzOC45YzguOS0zLjYsMjAuNi01LjYsMzIuNi01LjZjMTIsMCwyMy42LDIsMzIuNiw1LjZ2LTM4LjljLTguOSwzLjYtMjAuNiw1LjYtMzIuNiw1LjYgICAgQy0xODcsMz'+
			'gzLjMtMTk4LjYsMzgxLjItMjA3LjYsMzc3Ljd6IE0tMTc1LDQwOS4xYy0xMS4xLDAtMjIsMS43LTMwLjgsNC44di02LjdjOC41LTEuNCwxOS40LTIuMywzMC44LTIuM2MyLjEsMCw0LjEsMCw2LjIsMC4xICAgIGwtNC4yLDQuMUMtMTczLjcsNDA5LjItMTc0LjMsNDA5LjEtMTc1LDQwOS4xeiBNLTE0NC4yLDQxMy45Yy03LjYtMi43LTE2LjctNC4zLTI2LjMtNC43bDE1LjYtMTUuMmMwLjMtMC4zLDAuNi0wLjQsMS0wLjQgICAgYzAuNCwwLDAuNywwLjEsMSwwLjRsOC43LDguNUMtMTQ0LjIsNDAyLjUtMTQ0LjIsNDEzLjktMTQ0LjIsNDEzLjl6IE0tMTU0LjYsMzgzYzIuMy0wLjQsNC40LDAuNiw0'+
			'LjcsMi4zICAgIGMwLjMsMS43LTEuMywzLjQtMy41LDMuOWMtMi4zLDAuNC00LjQtMC42LTQuNy0yLjNDLTE1OC40LDM4NS4yLTE1Ni45LDM4My41LTE1NC42LDM4M3ogTS0xNzMuMiwzODkuOWwxMCw5LjdsLTMuOCwzLjcgICAgYy0yLjYtMC4xLTUuMy0wLjEtOC0wLjFjLTUuNCwwLTEwLjcsMC4yLTE1LjcsMC41bDE0LjItMTMuOUMtMTc1LjYsMzg5LTE3NC4xLDM4OS0xNzMuMiwzODkuOXoiLz4KICA8L2c+CiA8L2c+CiA8ZyBpZD0iTGF5ZXJfMiI+CiAgPGc+CiAgIDxwYXRoIGZpbGw9IiNGRkZGRkYiIGQ9Ik0tMTkwLjcsNDAzLjhjNS0wLjMsMTAuMy0wLjUsMTUuNy0wLjVjMi43LDAsNS4zLD'+
			'AsOCwwLjFsMy44LTMuN2wtMTAtOS43Yy0wLjktMC45LTIuNC0wLjktMy4zLDAgICAgTC0xOTAuNyw0MDMuOHoiLz4KICAgPHBhdGggZmlsbD0iI0ZGRkZGRiIgZD0iTS0xNzUsNDA1Yy0xMS4zLDAtMjIuMywwLjgtMzAuOCwyLjN2Ni43YzguOC0zLjEsMTkuNi00LjgsMzAuOC00LjhjMC43LDAsMS4zLDAsMiwwbDQuMi00LjEgICAgQy0xNzAuOSw0MDUtMTcyLjksNDA1LTE3NSw0MDV6Ii8+CiAgIDxwYXRoIGZpbGw9IiNGRkZGRkYiIGQ9Ik0tMTUzLjksMzkzLjZjLTAuNCwwLTAuNywwLjEtMSwwLjRsLTE1LjYsMTUuMmM5LjUsMC40LDE4LjcsMiwyNi4zLDQuN3YtMTEuNGwtOC43LTguNSAgICBD'+
			'LTE1My4yLDM5My44LTE1My41LDM5My42LTE1My45LDM5My42eiIvPgogICA8cGF0aCBmaWxsPSIjRkZGRkZGIiBkPSJNLTEzOSwzNzIuM2MtMC43LTAuNC0xLjUtMC41LTIuMi0wLjFjLTguNyw0LjItMjEsNi42LTMzLjgsNi42Yy0xMi45LDAtMjUuMi0yLjQtMzMuOC02LjYgICAgYy0wLjctMC4zLTEuNS0wLjMtMi4yLDAuMWMtMC43LDAuNC0xLjEsMS4xLTEuMSwxLjlWNDIwYzAsMC44LDAuNCwxLjUsMS4xLDEuOWMwLjQsMC4yLDAuOCwwLjMsMS4yLDAuM2MwLjMsMCwwLjctMC4xLDEtMC4yICAgIGM4LjctNC4yLDIxLTYuNiwzMy44LTYuNmMxMi44LDAsMjUuMiwyLjQsMzMuOCw2LjZjMC43LD'+
			'AuMywxLjUsMC4zLDIuMi0wLjFjMC43LTAuNCwxLjEtMS4xLDEuMS0xLjl2LTQ1LjggICAgQy0xMzcuOSwzNzMuNC0xMzguMywzNzIuNy0xMzksMzcyLjN6IE0tMTQyLjQsNDE2LjVjLTguOS0zLjYtMjAuNi01LjYtMzIuNi01LjZzLTIzLjYsMi0zMi42LDUuNnYtMzguOSAgICBjOC45LDMuNiwyMC42LDUuNiwzMi42LDUuNmMxMiwwLDIzLjYtMiwzMi42LTUuNlY0MTYuNXoiLz4KICAgPHBhdGggZmlsbD0iI0ZGRkZGRiIgZD0iTS0xNTMuNCwzODkuMmMyLjMtMC40LDMuOS0yLjIsMy41LTMuOWMtMC4zLTEuNy0yLjQtMi43LTQuNy0yLjNjLTIuMywwLjQtMy45LDIuMi0zLjUsMy45ICAgIEMtMTU3'+
			'LjgsMzg4LjYtMTU1LjcsMzg5LjYtMTUzLjQsMzg5LjJ6Ii8+CiAgPC9nPgogPC9nPgo8L3N2Zz4K';
		me._ht_node_image__img.setAttribute('src',hs);
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els['ondragstart']=function() { return false; };
		el.appendChild(els);
		el.ggSubElement = els;
		elo=me._ht_node_image__imgo=document.createElement('img');
		elo.className='ggskin ggskin_svg';
		hs='data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0nMS4wJyBlbmNvZGluZz0ndXRmLTgnPz4KPCEtLSBHZW5lcmF0b3I6IEFkb2JlIElsbHVzdHJhdG9yIDE5LjEuMCwgU1ZHIEV4cG9ydCBQbHVnLUluIC4gU1ZHIFZlcnNpb246IDYuMDAgQnVpbGQgMCkgIC0tPgo8c3ZnIHhtbDpzcGFjZT0icHJlc2VydmUiIHZlcnNpb249IjEuMSIgeD0iMHB4IiBiYXNlUHJvZmlsZT0idGlueSIgaWQ9IkxheWVyXzEiIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB5PSIwcHgiIHZpZXdCb3g9Ii0yNDAgMzMyIDEzMCAxMzAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CiA8ZyBpZD0iTG'+
			'F5ZXJfMV8xXyI+CiAgPGc+CiAgIDxwYXRoIGZpbGw9IiMwMDAwMDAiIGQ9Ik0tMTc1LDMzNC43Yy0zNC40LDAtNjIuNCwyNy45LTYyLjQsNjIuNGMwLDM0LjQsMjcuOSw2Mi40LDYyLjQsNjIuNHM2Mi40LTI3LjksNjIuNC02Mi40ICAgIEMtMTEyLjYsMzYyLjctMTQwLjYsMzM0LjctMTc1LDMzNC43eiBNLTEzMy44LDQyMi41YzAsMC45LTAuNCwxLjctMS4yLDIuMWMtMC43LDAuNS0xLjYsMC41LTIuNCwwLjFjLTkuNi00LjYtMjMuMy03LjMtMzcuNi03LjMgICAgcy0yOCwyLjctMzcuNiw3LjNjLTAuMywwLjItMC43LDAuMi0xLjEsMC4yYy0wLjUsMC0wLjktMC4xLTEuMy0wLjRjLTAuNy0wLjUt'+
			'MS4yLTEuMy0xLjItMi4xdi01MC45YzAtMC45LDAuNC0xLjcsMS4yLTIuMSAgICBjMC43LTAuNSwxLjYtMC41LDIuNC0wLjFjOS42LDQuNiwyMy4zLDcuMywzNy42LDcuM2MxNC4zLDAsMjgtMi43LDM3LjYtNy4zYzAuOC0wLjQsMS43LTAuMywyLjQsMC4xYzAuNywwLjUsMS4yLDEuMywxLjIsMi4xICAgIEMtMTMzLjgsMzcxLjctMTMzLjgsNDIyLjUtMTMzLjgsNDIyLjV6Ii8+CiAgIDxwYXRoIGZpbGw9IiMwMDAwMDAiIGQ9Ik0tMjExLjIsMzc1LjV2NDMuMmM5LjktNCwyMi45LTYuMiwzNi4yLTYuMnMyNi4zLDIuMiwzNi4yLDYuMnYtNDMuMmMtOS45LDQtMjIuOSw2LjItMzYuMiw2LjIgICAgQy'+
			'0xODguMywzODEuNy0yMDEuMywzNzkuNS0yMTEuMiwzNzUuNXogTS0xNzUsNDEwLjVjLTEyLjQsMC0yNC40LDEuOS0zNC4yLDUuM3YtNy40YzkuNC0xLjYsMjEuNi0yLjUsMzQuMi0yLjUgICAgYzIuMywwLDQuNiwwLDYuOSwwLjFsLTQuNiw0LjVDLTE3My41LDQxMC41LTE3NC4zLDQxMC41LTE3NSw0MTAuNXogTS0xNDAuOCw0MTUuOGMtOC40LTMtMTguNi00LjgtMjkuMi01LjJsMTcuMy0xNi45ICAgIGMwLjMtMC4zLDAuNy0wLjUsMS4xLTAuNXMwLjgsMC4yLDEuMSwwLjVsOS42LDkuNEMtMTQwLjgsNDAzLjEtMTQwLjgsNDE1LjgtMTQwLjgsNDE1Ljh6IE0tMTUyLjMsMzgxLjVjMi41LTAuNSw0'+
			'LjksMC42LDUuMywyLjUgICAgYzAuNCwxLjktMS40LDMuOC0zLjksNC4zYy0yLjUsMC41LTQuOS0wLjYtNS4zLTIuNUMtMTU2LjYsMzgzLjktMTU0LjgsMzgyLTE1Mi4zLDM4MS41eiBNLTE3MywzODkuMWwxMS4xLDEwLjhsLTQuMiw0LjEgICAgYy0yLjktMC4xLTUuOS0wLjItOC44LTAuMmMtNiwwLTExLjgsMC4yLTE3LjQsMC42bDE1LjgtMTUuNEMtMTc1LjYsMzg4LjEtMTc0LDM4OC4xLTE3MywzODkuMXoiLz4KICA8L2c+CiA8L2c+CiA8ZyBpZD0iTGF5ZXJfMiI+CiAgPGc+CiAgIDxwYXRoIGZpbGw9IiNGRkZGRkYiIGQ9Ik0tMTkyLjQsNDA0LjVjNS42LTAuNCwxMS40LTAuNiwxNy40LTAuNm'+
			'MzLDAsNS45LDAuMSw4LjgsMC4ybDQuMi00LjFsLTExLjEtMTAuOGMtMS0xLTIuNi0xLTMuNiwwICAgIEwtMTkyLjQsNDA0LjV6Ii8+CiAgIDxwYXRoIGZpbGw9IiNGRkZGRkYiIGQ9Ik0tMTc1LDQwNS45Yy0xMi42LDAtMjQuNywwLjktMzQuMiwyLjV2Ny40YzkuNy0zLjQsMjEuOC01LjMsMzQuMi01LjNjMC43LDAsMS41LDAsMi4yLDBsNC42LTQuNSAgICBDLTE3MC40LDQwNS45LTE3Mi43LDQwNS45LTE3NSw0MDUuOXoiLz4KICAgPHBhdGggZmlsbD0iI0ZGRkZGRiIgZD0iTS0xNTEuNiwzOTMuMmMtMC40LDAtMC44LDAuMi0xLjEsMC41bC0xNy4zLDE2LjljMTAuNiwwLjQsMjAuOCwyLjMsMjku'+
			'Miw1LjJ2LTEyLjdsLTkuNi05LjQgICAgQy0xNTAuNywzOTMuNC0xNTEuMSwzOTMuMi0xNTEuNiwzOTMuMnoiLz4KICAgPHBhdGggZmlsbD0iI0ZGRkZGRiIgZD0iTS0xMzUsMzY5LjVjLTAuNy0wLjUtMS42LTAuNS0yLjQtMC4xYy05LjYsNC42LTIzLjMsNy4zLTM3LjYsNy4zcy0yOC0yLjctMzcuNi03LjMgICAgYy0wLjgtMC40LTEuNy0wLjMtMi40LDAuMWMtMC43LDAuNS0xLjIsMS4zLTEuMiwyLjF2NTAuOWMwLDAuOSwwLjQsMS43LDEuMiwyLjFjMC40LDAuMywwLjksMC40LDEuMywwLjRjMC40LDAsMC43LTAuMSwxLjEtMC4yICAgIGM5LjYtNC42LDIzLjMtNy4zLDM3LjYtNy4zYzE0LjMsMC'+
			'wyOCwyLjcsMzcuNiw3LjNjMC44LDAuNCwxLjcsMC4zLDIuNC0wLjFzMS4yLTEuMywxLjItMi4xdi01MC45ICAgIEMtMTMzLjgsMzcwLjgtMTM0LjMsMzcwLTEzNSwzNjkuNXogTS0xMzguOCw0MTguN2MtOS45LTQtMjIuOS02LjItMzYuMi02LjJzLTI2LjMsMi4yLTM2LjIsNi4ydi00My4yYzkuOSw0LDIyLjksNi4yLDM2LjIsNi4yICAgIGMxMy4zLDAsMjYuMy0yLjIsMzYuMi02LjJWNDE4Ljd6Ii8+CiAgIDxwYXRoIGZpbGw9IiNGRkZGRkYiIGQ9Ik0tMTUxLDM4OC4zYzIuNS0wLjUsNC4zLTIuNCwzLjktNC4zYy0wLjQtMS45LTIuNy0zLTUuMy0yLjVjLTIuNSwwLjUtNC4zLDIuNC0zLjksNC4z'+
			'ICAgIEMtMTU1LjksMzg3LjctMTUzLjUsMzg4LjgtMTUxLDM4OC4zeiIvPgogIDwvZz4KIDwvZz4KPC9zdmc+Cg==';
		me._ht_node_image__imgo.setAttribute('src',hs);
		elo.setAttribute('style','position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;visibility:hidden;pointer-events:none;;');
		elo['ondragstart']=function() { return false; };
		el.appendChild(elo);
		el.ggSubElementOver = elo;
		el.ggId="ht_node_image";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=false;
		el.className="ggskin ggskin_svg ";
		el.ggType='svg';
		hs ='';
		hs+='cursor : pointer;';
		hs+='height : 32px;';
		hs+='left : calc(50% - ((32px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((32px + 0px) / 2) + 0px);';
		hs+='visibility : hidden;';
		hs+='width : 32px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._ht_node_image.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.ggNodeId;
		}
		me._ht_node_image.logicBlock_visible = function() {
			var newLogicStateVisible;
			if (
				((player.nodeVisited(me._ht_node_image.ggElementNodeId()) == true)) || 
				((me.hotspot.customimage != ""))
			)
			{
				newLogicStateVisible = 0;
			}
			else {
				newLogicStateVisible = -1;
			}
			if (me._ht_node_image.ggCurrentLogicStateVisible != newLogicStateVisible) {
				me._ht_node_image.ggCurrentLogicStateVisible = newLogicStateVisible;
				me._ht_node_image.style.transition='';
				if (me._ht_node_image.ggCurrentLogicStateVisible == 0) {
					me._ht_node_image.style.visibility="hidden";
					me._ht_node_image.ggVisible=false;
				}
				else {
					me._ht_node_image.style.visibility="hidden";
					me._ht_node_image.ggVisible=false;
				}
			}
		}
		me._ht_node_image.logicBlock_visible();
		me._ht_node_image.onmouseover=function (e) {
			me._ht_node_image__img.style.visibility='hidden';
			me._ht_node_image__imgo.style.visibility='inherit';
			me.elementMouseOver['ht_node_image']=true;
		}
		me._ht_node_image.onmouseout=function (e) {
			me._ht_node_image__img.style.visibility='inherit';
			me._ht_node_image__imgo.style.visibility='hidden';
			me.elementMouseOver['ht_node_image']=false;
		}
		me._ht_node_image.ggUpdatePosition=function (useTransition) {
		}
		me._ht_node.appendChild(me._ht_node_image);
		el=me._hs=document.createElement('div');
		el.ggId="hs";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_container ";
		el.ggType='container';
		hs ='';
		hs+='cursor : pointer;';
		hs+='height : 50px;';
		hs+='left : calc(50% - ((50px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((50px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 50px;';
		hs+='pointer-events:none;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._hs.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.ggNodeId;
		}
		me._hs.ggUpdatePosition=function (useTransition) {
		}
		el=me._lottie_1=document.createElement('div');
		el.ggLottie = lottie.loadAnimation({
			container: el,
			path: basePath + 'images/lottie_1.json',
			autoplay: true,
			loop: true,
			rendererSettings: {
				preserveAspectRatio: 'xMinYMin meet'
			}
		});
		el.ggLottie.setSpeed(0.9);
		el.ggId="Lottie 1";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_lottie ";
		el.ggType='lottie';
		hs ='';
		hs+='background : rgba(0,0,0,0);';
		hs+='cursor : pointer;';
		hs+='height : 170px;';
		hs+='left : calc(50% - ((170px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((170px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 170px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._lottie_1.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.ggNodeId;
		}
		me._lottie_1.ggUpdatePosition=function (useTransition) {
		}
		me._hs.appendChild(me._lottie_1);
		el=me._circulo=document.createElement('div');
		el.ggId="circulo";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #f26513;';
		hs+='border : 3px solid #ffffff;';
		hs+='border-radius : 70px;';
		hs+='cursor : pointer;';
		hs+='height : 50px;';
		hs+='left : calc(50% - ((50px + 6px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((50px + 6px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 50px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._circulo.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.ggNodeId;
		}
		me._circulo.ggUpdatePosition=function (useTransition) {
		}
		el=me._image_7=document.createElement('div');
		els=me._image_7__img=document.createElement('img');
		els.className='ggskin ggskin_image_7';
		hs='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AAAACXBIWXMAAA51AAAOdQG5Y1EyAAAFJGlUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4gPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iQWRvYmUgWE1QIENvcmUgOS4xLWMwMDIgNzkuZGJhM2RhMywgMjAyMy8xMi8xMy0wNTowNjo0OSAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YW'+
			'JvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczpkYz0iaHR0cDovL3B1cmwub3JnL2RjL2VsZW1lbnRzLzEuMS8iIHhtbG5zOnBob3Rvc2hvcD0iaHR0cDovL25zLmFkb2JlLmNvbS9waG90b3Nob3AvMS4wLyIgeG1sbnM6eG1wTU09Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9tbS8iIHhtbG5zOnN0RXZ0PSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvc1R5cGUvUmVzb3VyY2VFdmVudCMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIDI1LjcgKDIwMjQwMzI3Lm0uMjU2NCA2YzRlNzY3KSAgKFdpbmRvd3MpIiB4bXA6Q3Jl'+
			'YXRlRGF0ZT0iMjAyNC0wNC0wMVQwODo0MDozOS0wMzowMCIgeG1wOk1vZGlmeURhdGU9IjIwMjQtMDQtMDFUMDg6NDE6MTAtMDM6MDAiIHhtcDpNZXRhZGF0YURhdGU9IjIwMjQtMDQtMDFUMDg6NDE6MTAtMDM6MDAiIGRjOmZvcm1hdD0iaW1hZ2UvcG5nIiBwaG90b3Nob3A6Q29sb3JNb2RlPSIzIiB4bXBNTTpJbnN0YW5jZUlEPSJ4bXAuaWlkOjZjZWMxMjU3LTA5ZTUtODE0Yy05NzM0LTljNjU3ZDEwY2EwNCIgeG1wTU06RG9jdW1lbnRJRD0ieG1wLmRpZDo2Y2VjMTI1Ny0wOWU1LTgxNGMtOTczNC05YzY1N2QxMGNhMDQiIHhtcE1NOk9yaWdpbmFsRG9jdW1lbnRJRD0ieG1wLmRpZDo2Y2VjMT'+
			'I1Ny0wOWU1LTgxNGMtOTczNC05YzY1N2QxMGNhMDQiPiA8eG1wTU06SGlzdG9yeT4gPHJkZjpTZXE+IDxyZGY6bGkgc3RFdnQ6YWN0aW9uPSJjcmVhdGVkIiBzdEV2dDppbnN0YW5jZUlEPSJ4bXAuaWlkOjZjZWMxMjU3LTA5ZTUtODE0Yy05NzM0LTljNjU3ZDEwY2EwNCIgc3RFdnQ6d2hlbj0iMjAyNC0wNC0wMVQwODo0MDozOS0wMzowMCIgc3RFdnQ6c29mdHdhcmVBZ2VudD0iQWRvYmUgUGhvdG9zaG9wIDI1LjcgKDIwMjQwMzI3Lm0uMjU2NCA2YzRlNzY3KSAgKFdpbmRvd3MpIi8+IDwvcmRmOlNlcT4gPC94bXBNTTpIaXN0b3J5PiA8L3JkZjpEZXNjcmlwdGlvbj4gPC9yZGY6UkRGPiA8L3g6'+
			'eG1wbWV0YT4gPD94cGFja2V0IGVuZD0iciI/PppODlQAABdSSURBVHic7d1rqO15XcfxzzmOF8wuUtmMJQYpRWpBWGZBzExIWKMVWASC9KwHkUT0RMlUqqGIHlhQ0dOkMLNsLNTxTkFSUJBa3kB7UHNmRh2nbMzLtHuwzvLs2bNva63/7fv/vl4wDGf2OXv9GIb5vPdvrbX3laOjowAAvVyd+wAAwPQEAAA0JAAAoCEBAAANCQAAaEgAAEBDAgAAGhIAANCQAACAhgQAADQkAACgIQEAAA0JAABoSAAAQEMCAAAaEgAA0JAAAICGBAAANCQAAKAhAQAADQkAAGhIAABAQwIAABoSAADQkAAAgIYEAAA0JAAAoCEBAAANCQAAaEgAAEBDAgAAGhIAANCQAACAhgQAADQkAACgIQEAAA0JAABoSAAAQEMCAAAaEgAA0J'+
			'AAAICGBAAANCQAAKAhAQAADQkAAGhIAABAQwIAABoSAADQkAAAgIYEAAA0JAAAoCEBAAANCQAAaEgAAEBDAgAAGhIAANCQAACAhgQAADQkAACgIQEAAA0JAABoSAAAQEMCAAAaEgAA0JAAAICGBAAANCQAAKAhAQAADQkAAGhIAABAQwIAABoSAADQkAAAgIYEAAA0JAAAoCEBAAANCQAAaEgAAEBDAgAAGhIAANCQAACAhgQAADQkAACgIQEAAA0JAABoSAAAQEMCAAAaEgAA0JAAAICGBAAANCQAAKAhAQAADQkAAGhIAABAQwIAABoSAADQkAAAgIYEAAA0JAAAoCEBAAANCQAAaEgAAEBDAgAAGhIAANDQTXMfAJjMlSRfn+TmJLdc//uXk9yT5Nr1vz842+mASQkAWK8nJXlBkjuS3J7km5M89oI/8/kkn0zy'+
			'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';
		els.setAttribute('src',hs);
		els.ggNormalSrc=hs;
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els.className='ggskin ggskin_image';
		els['ondragstart']=function() { return false; };
		player.checkLoaded.push(els);
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Image 7";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_image ";
		el.ggType='image';
		hs ='';
		hs+='cursor : pointer;';
		hs+='height : 35px;';
		hs+='left : calc(50% - ((35px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((35px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 35px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._image_7.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.ggNodeId;
		}
		me._image_7.ggUpdatePosition=function (useTransition) {
		}
		me._circulo.appendChild(me._image_7);
		me._hs.appendChild(me._circulo);
		me._ht_node.appendChild(me._hs);
		el=me._ht_node_customimage=document.createElement('div');
		els=me._ht_node_customimage__img=document.createElement('img');
		els.className='ggskin ggskin_external';
		hs ='';
		hs += 'position: absolute;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els.onload=function() {me._ht_node_customimage.ggUpdatePosition();}
		el.appendChild(els);
		el.ggSubElement = els;
		hs ='';
		el.ggAltText="";
		el.ggScrollbars=false;
		el.ggUpdateText = function() {
			me._ht_node_customimage.ggSubElement.setAttribute('alt', player._(me._ht_node_customimage.ggAltText));
			me._ht_node_customimage.ggUpdateImageTranslation();
		}
		el.ggSetImage = function(img) {
			me._ht_node_customimage.ggText_untranslated = img;
			me._ht_node_customimage.ggUpdateImageTranslation();
		}
		el.ggUpdateImage = function() {
			me._ht_node_customimage.ggSubElement.style.width = '0px';
			me._ht_node_customimage.ggSubElement.style.height = '0px';
			me._ht_node_customimage.ggSubElement.src='';
			me._ht_node_customimage.ggSubElement.src=me._ht_node_customimage.ggText;
		}
		el.ggUpdateImageTranslation = function() {
			if (me._ht_node_customimage.ggText != player._(me._ht_node_customimage.ggText_untranslated)) {
				me._ht_node_customimage.ggText = player._(me._ht_node_customimage.ggText_untranslated);
				me._ht_node_customimage.ggUpdateImage()
			}
		}
		if ((hotspot) && (hotspot.customimage)) {
			el.ggText=el.ggText_untranslated=hotspot.customimage;
			els.setAttribute('src', hotspot.customimage);
			els.style.width=hotspot.customimagewidth + 'px';
			els.style.height=hotspot.customimageheight + 'px';
			me.ggUse3d = hotspot.use3D;
			me.gg3dDistance = hotspot.distance3D;
		}
		els['ondragstart']=function() { return false; };
		player.checkLoaded.push(els);
		el.ggUpdateText();
		el.ggId="ht_node_CustomImage";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_external ";
		el.ggType='external';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='cursor : pointer;';
		hs+='height : 50px;';
		hs+='left : calc(50% - ((50px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((50px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 50px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._ht_node_customimage.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.ggNodeId;
		}
		me._ht_node_customimage.logicBlock_visible = function() {
			var newLogicStateVisible;
			if (
				((me.hotspot.customimage == ""))
			)
			{
				newLogicStateVisible = 0;
			}
			else {
				newLogicStateVisible = -1;
			}
			if (me._ht_node_customimage.ggCurrentLogicStateVisible != newLogicStateVisible) {
				me._ht_node_customimage.ggCurrentLogicStateVisible = newLogicStateVisible;
				me._ht_node_customimage.style.transition='';
				if (me._ht_node_customimage.ggCurrentLogicStateVisible == 0) {
					me._ht_node_customimage.style.visibility="hidden";
					me._ht_node_customimage.ggSubElement.src='';
					me._ht_node_customimage.ggVisible=false;
				}
				else {
					me._ht_node_customimage.style.visibility=(Number(me._ht_node_customimage.style.opacity)>0||!me._ht_node_customimage.style.opacity)?'inherit':'hidden';
					me._ht_node_customimage.ggSubElement.src=me._ht_node_customimage.ggText;
					me._ht_node_customimage.ggVisible=true;
				}
			}
		}
		me._ht_node_customimage.logicBlock_visible();
		me._ht_node_customimage.ggUpdatePosition=function (useTransition) {
			var parentWidth = me._ht_node_customimage.clientWidth;
			var parentHeight = me._ht_node_customimage.clientHeight;
			var img = me._ht_node_customimage__img;
			var aspectRatioDiv = me._ht_node_customimage.clientWidth / me._ht_node_customimage.clientHeight;
			var aspectRatioImg = img.naturalWidth / img.naturalHeight;
			if (img.naturalWidth < parentWidth) parentWidth = img.naturalWidth;
			if (img.naturalHeight < parentHeight) parentHeight = img.naturalHeight;
			var currentWidth,currentHeight;
			if ((hotspot) && (hotspot.customimage)) {
				currentWidth  = hotspot.customimagewidth;
				currentHeight = hotspot.customimageheight;
			}
			if (!me._ht_node_customimage.ggScrollbars || currentWidth < me._ht_node_customimage.clientWidth) {
				img.style.right='';
				img.style.left='50%';
				img.style.marginLeft='-' + currentWidth/2 + 'px';
			} else {
				img.style.right='';
				img.style.left='0px';
				img.style.marginLeft='0px';
				me._ht_node_customimage.scrollLeft=currentWidth / 2 - me._ht_node_customimage.clientWidth / 2;
			}
			if (!me._ht_node_customimage.ggScrollbars || currentHeight < me._ht_node_customimage.clientHeight) {
				img.style.bottom='';
				img.style.top='50%';
				img.style.marginTop='-' + currentHeight/2 + 'px';
			} else {
				img.style.bottom='';
				img.style.top='0px';
				img.style.marginTop='0px';
				me._ht_node_customimage.scrollTop=currentHeight / 2 - me._ht_node_customimage.clientHeight / 2;
			}
		}
		me._ht_node.appendChild(me._ht_node_customimage);
		me._ht_node.logicBlock_scaling();
		me._ht_node_visited.logicBlock_visible();
		me._ht_node_image.logicBlock_visible();
		if ((hotspot) && (hotspot.customimage)) {
			me._ht_node_customimage.style.width=hotspot.customimagewidth + 'px';
			me._ht_node_customimage.style.height=hotspot.customimageheight + 'px';
			let d = 0;
			me._ht_node_customimage.style.left='calc(50% - ' + ((hotspot.customimagewidth)/2 + 0) +'px' + ((d<0) ? ' - ' : ' + ') + d + 'px)';
			d = 0;
			me._ht_node_customimage.style.top='calc(50% - ' + ((hotspot.customimageheight)/2 + 0) +'px' + ((d<0) ? ' - ' : ' + ') + d + 'px)';
		}
		me._ht_node_customimage.logicBlock_visible();
			me.ggEvent_activehotspotchanged=function() {
				me._ht_node_visited.logicBlock_visible();
				me._ht_node_image.logicBlock_visible();
				me._ht_node_customimage.logicBlock_visible();
			};
			me.ggEvent_changenode=function() {
				me._ht_node_visited.logicBlock_visible();
				me._ht_node_image.logicBlock_visible();
				me._ht_node_customimage.logicBlock_visible();
			};
			me.ggEvent_changevisitednodes=function() {
				me._ht_node_visited.logicBlock_visible();
				me._ht_node_image.logicBlock_visible();
			};
			me.ggEvent_configloaded=function() {
				me._ht_node_visited.logicBlock_visible();
				me._ht_node_image.logicBlock_visible();
				me._ht_node_customimage.logicBlock_visible();
			};
			me.ggEvent_sizechanged=function() {
				me._ht_node.logicBlock_scaling();
			};
			me.__div = me._ht_node;
	};
	me.addSkinHotspot=function(hotspot) {
		var hsinst = null;
		{
				hotspot.skinid = 'ht_node';
				hsinst = new SkinHotspotClass_ht_node(me, hotspot);
			if (!hotspotTemplates.hasOwnProperty(hotspot.skinid)) {
				hotspotTemplates[hotspot.skinid] = [];
			}
			hotspotTemplates[hotspot.skinid].push(hsinst);
		}
		return hsinst;
	}
	me.removeSkinHotspots=function() {
		hotspotTemplates = {};
	}
	player.addListener('hotspotsremoved',function() {
			me.removeSkinHotspots();
	});
	player.addListener('changenode', function() {
		me.ggUserdata=player.userdata;
	});
	me.skinTimerEvent=function() {
		if (player.isInVR()) return;
		me.ggCurrentTime=new Date().getTime();
		me._timeranimation.ggUpdateConditionTimer();
		if (me._timeranimation.ggLastIsActive!=me._timeranimation.ggIsActive()) {
			me._timeranimation.ggLastIsActive=me._timeranimation.ggIsActive();
			if (me._timeranimation.ggLastIsActive) {
			} else {
				if (player.transitionsDisabled) {
					me._blackscreentint.style.transition='none';
				} else {
					me._blackscreentint.style.transition='all 1000ms ease 0ms';
				}
				me._blackscreentint.style.opacity='0';
				me._blackscreentint.style.visibility='hidden';
				if (
					(
						((player.nodeVisited(me._timeranimation.ggElementNodeId()) == false))
					)
				) {
					me._loading.style.transition='none';
					me._loading.style.visibility='hidden';
					me._loading.ggVisible=false;
				}
				if (
					(
						((player.nodeVisited(me._timeranimation.ggElementNodeId()) == false))
					)
				) {
					if (player.transitionsDisabled) {
						me._ativar_musica.style.transition='none';
					} else {
						me._ativar_musica.style.transition='all 1000ms ease 1000ms';
					}
					me._ativar_musica.style.opacity='1';
					me._ativar_musica.style.visibility=me._ativar_musica.ggVisible?'inherit':'hidden';
				}
			}
		}
		me._timer_1.ggUpdateConditionTimer();
		if (me._timer_1.ggLastIsActive!=me._timer_1.ggIsActive()) {
			me._timer_1.ggLastIsActive=me._timer_1.ggIsActive();
			if (me._timer_1.ggLastIsActive) {
				player.setVariableValue('var_hotspot', player.getVariableValue('var_hotspot') + Number("1.00"));
				if (
					(
						((player.getVariableValue('var_hotspot') == Number("4")))
					)
				) {
					player.setVariableValue('var_hotspot', player.getVariableValue('var_hotspot') / Number("4.00"));
				}
			} else {
			}
		}
		for (const id in hotspotTemplates) {
			const tmpl=hotspotTemplates[id];
			tmpl.forEach(function(hotspot) {
				if (hotspot.hotspotTimerEvent) {
					hotspot.hotspotTimerEvent();
				}
			});
		};
	};
	player.addListener('timer', me.skinTimerEvent);
	me.addSkin();
	var style = document.createElement('style');
	style.type = 'text/css';
	hs='.ggskin { font-family: Verdana, Arial, Helvetica, sans-serif; font-size: 14px; line-height: normal; } .ggmarkdown p,.ggmarkdown h1,.ggmarkdown h2,.ggmarkdown h3,.ggmarkdown h4 { margin-top: 0px } .ggmarkdown { white-space:normal }@font-face { font-display: swap; font-family: "Roboto"; font-style: normal; font-weight: 300; src: url("$(skinbase)fonts/roboto-v30-latin-300.woff2") format("woff2"); } @font-face { font-display: swap; font-family: "Roboto"; font-style: normal; font-weight: 400; src: url("$(skinbase)fonts/roboto-v30-latin-regular.woff2") format("woff2"); } @font-face { font-display: swap; font-family: "Roboto"; font-style: normal; font-weight: 500; src: url("$(skinbase)fonts/roboto-v30-latin-500.woff2") format("woff2"); } @font-face { font-display: swap; font-family: "Roboto"; font-style: normal; font-weight: 700; src: url("$(skinbase)fonts/roboto-v30-latin-700.woff2") format("woff2"); } .titulo_principal { font-family: "Roboto"; text-shadow: 0px 0px 2px rgba(0,0,0,0.7); } .titulo_1 { font-family: "Roboto"; font-size: 10px; text-shadow: 0px 0px 1px rgba(0,0,0,0.7); } .bt_menu { font-family: "Roboto"; text-shadow: 0px 0px 1px rgba(0,0,0,0.7); } .mouse_over { } .mouse_over:hover{ z-index:555555 !important; transform-origin: 50% 100% !important; }';
	hs = hs.replace(/\$\(skinbase\)/g,basePath);
	style.appendChild(document.createTextNode(hs));
	document.head.appendChild(style);
	document.addEventListener('keyup', function(e) {
		if (e.key === 'Enter' || e.key === ' ') {
			let activeElement = document.activeElement;
			if (activeElement.classList.contains('ggskin') && activeElement.onclick) activeElement.onclick();
		}
	});
	document.addEventListener('keydown', function(e) {
		if (e.key === 'Enter' || e.key === ' ') {
			let activeElement = document.activeElement;
			if (activeElement.classList.contains('ggskin') && activeElement.onmousedown) activeElement.onmousedown();
		}
	});
	document.addEventListener('keyup', function(e) {
		if (e.key === 'Enter' || e.key === ' ') {
			let activeElement = document.activeElement;
			if (activeElement.classList.contains('ggskin') && activeElement.onmouseup) activeElement.onmouseup();
		}
	});
	me.skinTimerEvent();
	document.fonts.onloadingdone = () => {
		me.updateSize(me.divSkin);
	}
};