angular.module("myapp", ["ngRoute"])

.run(function ($rootScope) {
    $rootScope.cart = [];   // ✅ global cart
})

.config(function ($routeProvider) {
    $routeProvider
        .when("/home", {
            templateUrl: "home.html"
        })
        .when("/products", {
            templateUrl: "products.html",
            controller: "productctrl"
        })
        .when("/cart", {
            templateUrl: "cart.html",
            controller: "cartctrl"
        })
        .otherwise({
            redirectTo: "/home"
        });
});