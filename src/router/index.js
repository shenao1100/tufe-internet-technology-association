import { createRouter, createWebHistory } from 'vue-router'
import IndexPage from "../components/indexPage/IndexPage.vue";
import TechDepart from "../components/techDepartPage/TechDepart.vue";
import DesignDepart from "../components/designDepartPage/DesignDepart.vue";
import PlanDepart from "../components/planDepartPage/PlanDepart.vue";
import TrophyGroup from "../components/trophyGroupPage/TrophyGroup.vue";
import DepartmentPersonal from "../components/departmentPersonal/DepartmentPersonal.vue";
import About from "../components/about/About.vue";
import DocumentIndex from "../components/document/DocumentIndex.vue";
import Enroll2025 from '../components/enrollList/enroll-2025.vue'
import Tech2025 from '../components/invite/Tech-2025.vue'

const routes = [
    { path: '/', component: IndexPage, name: 'Home' },
    { path: '/techDepart', component: TechDepart, name: 'TechDepart' },
    { path: '/designDepart', component: DesignDepart, name: 'DesignDepart' },
    { path: '/planDepart', component: PlanDepart, name: 'PlanDepart' },
    { path: '/trophyGroup', component: TrophyGroup, name: 'TrophyGroup' },
    { path: '/departmentPersonal', component: DepartmentPersonal, name: 'DepartmentPersonal' },
    { path: '/about', component: About, name: 'About' },
    { path: '/document', component: DocumentIndex, name: 'DocumentIndex' },
    { path: '/enroll2025', component: Enroll2025, name: 'Enroll2025' },
    { path: "/invite-tech2025", component: Tech2025, name: 'Tech2025' },
]

const router = createRouter({
    history: createWebHistory(),
    routes,
})

export default router
