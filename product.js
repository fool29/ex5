angular.module("myapp").controller("productctrl", function ($scope, $rootScope) {

    $scope.products = [
        { name: "Product 1", price: 10 },
        { name: "Product 2", price: 20 },
        { name: "Product 3", price: 30 }
    ];

    $scope.addToCart = function (product) {
        $rootScope.cart.push(product);   // ✅ FIXED
    };
});