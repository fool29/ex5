angular.module("myapp").controller("cartctrl", function ($scope, $rootScope) {

    // ✅ Safe binding
    $scope.items = $rootScope.cart;

    // ✅ Remove item
    $scope.removeItem = function (index) {
        $scope.items.splice(index, 1);
    };

    // ✅ Clear full cart
    $scope.clearAll = function () {
        $scope.items.length = 0;
    };

    // ✅ Total price
    $scope.getTotal = function () {
        let total = 0;
        for (let i = 0; i < $scope.items.length; i++) {
            total += $scope.items[i].price;
        }
        return total;
    };
});