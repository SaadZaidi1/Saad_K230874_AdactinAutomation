# Test Cases

| ID | Title | Steps | Expected result | Assertions used |
|---|---|---|---|---|
| TC_E2E_01 | Complete booking and logout | Login; search Sydney/Hotel Creek/Standard with future dates; select first result; enter guest/payment data; book; search itinerary by generated ID; logout. | Booking confirmation and a 10-character order ID are shown, the same ID is found in itinerary, and logout is confirmed. | Search, selection, booking and itinerary URLs; visible controls; enabled Book Now; ID regex; itinerary order textbox; logout URL/message. |
| TC_POS_01 | Successful login | Open Build 2; login with `.env` account. | Search Hotel opens and Search is enabled. | Login title; Search Hotel URL; location visibility; button enabled. |
| TC_POS_02 | Valid hotel search | Select valid location, hotel, room type, rooms, dates, and guests; search. | Select Hotel results show a selectable result and Continue. | Select Hotel URL; first result visible; Continue enabled. |
| TC_POS_03 | Hotel selection and booking | Search; select first hotel; enter guest and dummy card data; book. | Booking confirmation opens. | Book Hotel URL; first-name field visible; Book Now enabled; confirmation URL. |
| TC_POS_04 | Confirmation order ID | Complete a booking. | Confirmation shows a generated 10-character uppercase alphanumeric ID and itinerary action. | Order field visible; ID regex; itinerary button visible. |
| TC_POS_05 | Logout after booking | Complete a booking; select Logout. | Logout page confirms the session ended. | Logout control visible; logout URL; confirmation message visible. |
| TC_NEG_01 | Invalid login | Submit an invalid username and password. | Login is rejected with the site error. | Login page title; Login enabled; exact invalid-login text; remains on index. |
| TC_NEG_02 | Search without required selections | Login; submit the empty search form. | Search stays on the form and requires Location. | Search button visible; exact `Please Select a Location`; location control visible. |
| TC_NEG_03 | Booking without personal details | Login; search and select a hotel; submit empty booking form. | Required first and last name messages appear; booking form stays open. | Book Now enabled; exact first/last-name errors; Book Hotel URL. |
| TC_NEG_04 | Invalid card number | Login; select a hotel; enter guest details, a 3-digit card number, and other payment fields; submit. | The site reports its 16-digit card-number validation. | Exact card-number error; card field visible; Book Now enabled. |
| TC_NEG_05 | Direct logout while logged out | Open `Logout.php` without logging in. | Logout page displays the confirmation and login-again route. | Logout title; logout URL; confirmation visible. |