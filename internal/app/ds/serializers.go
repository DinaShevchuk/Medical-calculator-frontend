
package ds

type DrugListSerializer struct {
    Dosage_drugs
    IsMine    bool  `json:"is_mine"`
    IsLiked   bool  `json:"is_liked"`
    LikeCount int64 `json:"like_count"`
}

type DrugShortSerializer struct {
    ID            int     `json:"id"`
    Title         string  `json:"title"`
    Description   string  `json:"description"`
    Status        string  `json:"status"`
    ImageKey      string  `json:"image_key"`
    VideoKey      string  `json:"video_key"`
    AdultDose     int     `json:"adult_dose"`
    Concentration float64 `json:"concentration"`
}

type DrugFeedSerializer struct {
    DrugShortSerializer
    IsLiked   bool  `json:"is_liked"`
    LikeCount int64 `json:"like_count"`
}

type DrugFullSerializer struct {
    Dosage_drugs
    Creator User `json:"creator"`
}

type DrugDraftSerializer struct {
    ID            int     `json:"id"`
    Title         string  `json:"title"`
    Status        string  `json:"status"`
    ImageKey      string  `json:"image_key"`
    VideoKey      string  `json:"video_key"`
    AdultDose     int     `json:"adult_dose"`
    Concentration float64 `json:"concentration"`
}
