var ACE_COUNTER = function(){
	var order_code = "";
	var type = 'normal';
	var _AceTM;
	var setType = function(t){
		type = t;
	};

	var AM_Cart = function(id, name, count){
		var c = {
			pd : id,
			pn : name,
			qy : count
		};
		var u = (!AM_Cart) ? [] : AM_Cart;
		u[c.pd] = c;
		return u;
	};

	/* 장바구니 담기 완료 */
	var AddToCart = function(id, name, count){
		if ( type == 'ecommerce') {
			if ( typeof AW_F_D != 'undefined' ) {
				AW_F_D(id, 'i', count);
			}
		} else {
			AM_Cart(id, name, count);
		}
	};

	/* 회원가입 완료 */
	var CompleteJoin = function(id){
		if ( type == 'ecommerce' ) {
			var _jn = 'join';
			var _jid = id;
		} else if ( type == 'mobile' ) {
			var m_jn = 'join';
			var m_jid = id;
		}else{
			var jn = 'join';
			var jid = id;
		}
	};

  var CompleteLogin = function(id){
      if ( type == 'mobile' ) {
        var m_id = id;
      }else{
        var _id = id;
      } 
  };

	/* 상품 상세페이지 */
	var ProdDetail = function(name, price, category, id){
		if ( type == 'ecommerce' ) {
			_pd = name;
			_ct = category;
			_amt = price;
		} else if ( type == 'mobile' ) {
			var m_pd = name;
			var m_ct = category;
			var m_amt = price;
		}else{
			var pd = name;
			var amt = price;
		}
	};

	/* 구매 완료 페이지 */
	var SettingPayment = function(code,total_price){
		order_code = code;
		if ( type == 'ecommerce' ){
			return;
		}
		_AceTM = (_AceTM||{});
		_AceTM.Buy={
			bOrderNo: code, //주문번호
			bTotalPrice: total_price, //주문 총가격
			bItem:[] // 주문리스트
		};
	};

	var AddorderInfo = function(id, name, count, price, category){
		if ( type == 'ecommerce' ){
			_A_amt[_ace_countvar] = price;
			_A_nl[_ace_countvar] = count;
			_A_pl[_ace_countvar] = id;
			_A_pn[_ace_countvar] = name;
			_A_ct[_ace_countvar] = category;	// 제품 카테고리명
			_ace_countvar++;
			return;
		}
		_AceTM.Buy.bItem.push({
			pCode : id,
			pName : name,
			pQuantity : count,
			pPrice : price
		});
	};
	var CompletePayment = function(){
		if ( type == 'ecommerce' ) {
			if ( typeof AEC_B_L != 'undefined' ){
				AEC_B_L();
			}
		} else if ( type == 'mobile' ) {
			var m_order_code= order_code;		// 주문코드 필수 입력
			var m_buy="finish"; //구매 완료 변수(finish 고정값)
		}else{
			var order_code= order_code;		// 주문코드 필수 입력
			var buy="finish"; //구매 완료 변수(finish 고정값)
		}
	};

	var CompleteSearch = function(keyword){
		var _skey = keyword ;        // 내부검색어
	};

	return {
		"setType": function(t){
			setType(t);
		},
		"AddToCart": function(id, name, count){
			AddToCart(id, name, count);
		},
		"CompleteJoin": function(id){
			CompleteJoin(id);
		},
    "CompleteLogin": function(id){
      CompleteLogin(id);
    },
		"ProdDetail" : function(name, price, category, id){
			ProdDetail(name, price, category, id);
		},
		"SettingPayment" : function(code,total_price){
			SettingPayment(code,total_price);
		},
		"AddorderInfo" : function(id, name, count, price, category){
			AddorderInfo(id, name, count, price, category);
		},
		"CompletePayment" : function(){
			CompletePayment();
		},
		"CompleteSearch" : function(keyword){
			CompleteSearch(keyword);
		}
	}
}();