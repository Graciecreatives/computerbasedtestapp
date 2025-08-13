import { ref, onMounted } from "vue";

export const useContent = () => {
  const content = ref(null);
  const loading = ref(true);
  const error = ref(null);

  onMounted(async () => {
    try {
      const res = await fetch("http://localhost:3000/questions");

      if (!res.ok) throw new Error("Failed to load questions");

      content.value = await res.json();
    } catch (err) {
      console.log("Something went wrong")
      error.value = err || err.message || "Something went wrong"
    }finally{
      loading.value = true
    }
  });

  return {content, loading , error}
};
