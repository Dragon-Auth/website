// utils/github.ts

export async function getGithubStars(): Promise<number> {
  try {
    const res = await fetch('https://api.github.com/repos/Dragon-Auth/dragon-auth', {
      next: { revalidate: 3600 }
    });

    if (!res.ok) {
      console.warn('GitHub API returned an error:', res.statusText);
      return 0; 
    }

    const data = await res.json();
    return data.stargazers_count;
  } catch (error) {
    console.error('Failed to fetch GitHub stars:', error);
    return 0;
  }
}