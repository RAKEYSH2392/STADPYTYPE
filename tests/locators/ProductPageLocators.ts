export const productPageLocators = {
    settingIcon : "#react-burger-menu-btn",
    logoutLink : "#logout_sidebar_link",
    aboutLink : "#about_sidebar_link",
    requestDemoButton : 'a[href="/request-demo"]:has-text("Book A Demo")',
    // requestDemoButton : ':is(section, div):has-text("AURA is the only closed-loop agentic AI platform") a[href="/request-demo"]:has-text("Book A Demo")',
    // requestDemoButton : "button:has-text('Book A Demo')",
    // tryitFreeButton : "button:has-text('Start Free')",
    tryitFreeButton : 'a:has-text("Start Free")',
    productNames : ".inventory_item_name",
    productDescription : ".inventory_item_desc",
    productPrices : ".inventory_item_price",
    addToCartButtons : ".btn.btn_small.btn_inventory"

}