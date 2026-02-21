app.controller("AdminController", function ($scope, $http) {

    /* USERS */
    $scope.users = [];
    $scope.recruiters = [];
    $scope.jobs = [];
    $scope.skills = [];
    $scope.reports = {};

// ===== Pagination (Recruiters, Skills, Jobs) =====
$scope.currentPage = 1;
$scope.itemsPerPage = 5;

$scope.pageCount = function(list){
    if(!list) return 1;
    return Math.ceil(list.length / $scope.itemsPerPage) || 1;
};

$scope.prevPage = function(list){
    if($scope.currentPage > 1){
        $scope.currentPage--;
    }
};

$scope.nextPage = function(list){
    if($scope.currentPage < $scope.pageCount(list)){
        $scope.currentPage++;
    }
};

    // Load all users
    $scope.loadUsers = function () {
        $http.get("api/users/list.php").then(res => {
            if (res.data.status === "success") {
                $scope.users = res.data.data;
                $scope.recruiters = $scope.users.filter(u => u.role === 'recruiter');
            }
        });
    };

    // Approve recruiter
    $scope.approveRecruiter = function (id) {
        $http.post("api/admin/approve-recruiter.php", { id: id })
            .then(() => {
                alert("Recruiter approved");
                $scope.loadUsers();
            });
    };

    // Block user
    $scope.blockUser = function (id) {
        if (!confirm("Block this user?")) return;

        $http.post("api/admin/block-user.php", { id: id })
            .then(() => {
                alert("User blocked");
                $scope.loadUsers();
            });
    };

    // Load jobs
    $scope.loadJobs = function () {
        $http.get("api/jobs/list.php").then(res => {
            $scope.jobs = res.data.data;
        });
    };

    // Load skills
    $scope.loadSkills = function () {
        $http.get("api/skills/list.php").then(res => {
            $scope.skills = res.data.data;
        });
    };

    // Add skill
    $scope.addSkill = function () {
        if (!$scope.newSkill) return;
        $http.post("api/skills/add.php", { skill_name: $scope.newSkill })
            .then(() => {
                alert("Skill added");
                $scope.newSkill = "";
                $scope.loadSkills();
            });
    };

    // Load reports
    $scope.loadReports = function () {
        $http.get("api/admin/reports.php").then(res => {
            $scope.reports = res.data;
        });
    };

    // Initial load
    $scope.loadUsers();
    $scope.loadJobs();
    $scope.loadSkills();
    $scope.loadReports();
});
